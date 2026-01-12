import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { DownloadEntity } from './entities/download.entity';
import { CreateDownloadDto } from './dto/create-download.dto';
import * as crypto from 'crypto';

@Injectable()
export class DownloadsService {
    constructor(
        @InjectRepository(DownloadEntity)
        private readonly downloadRepository: Repository<DownloadEntity>,
    ) { }

    async createDownload(createDownloadDto: CreateDownloadDto): Promise<DownloadEntity> {
        const { expiryDays = 30, maxDownloads = 5, ...rest } = createDownloadDto;

        // Generate secure token
        const downloadToken = this.generateSecureToken();

        // Calculate expiration date
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + expiryDays);

        const download = this.downloadRepository.create({
            ...rest,
            downloadToken,
            maxDownloads,
            expiresAt,
            downloadCount: 0,
            isActive: true,
        });

        return await this.downloadRepository.save(download);
    }

    async getDownloadById(id: string): Promise<DownloadEntity> {
        const download = await this.downloadRepository.findOne({
            where: { id },
            relations: ['user', 'order', 'product'],
        });

        if (!download) {
            throw new NotFoundException(`Download with ID ${id} not found`);
        }

        return download;
    }

    async getDownloadByToken(token: string): Promise<DownloadEntity> {
        const download = await this.downloadRepository.findOne({
            where: { downloadToken: token },
            relations: ['user', 'order', 'product'],
        });

        if (!download) {
            throw new NotFoundException(`Download not found`);
        }

        return download;
    }

    async getDownloadsByUser(userId: number): Promise<DownloadEntity[]> {
        return await this.downloadRepository.find({
            where: { userId },
            relations: ['product', 'order'],
            order: { createdAt: 'DESC' },
        });
    }

    async getDownloadsByOrder(orderId: string): Promise<DownloadEntity[]> {
        return await this.downloadRepository.find({
            where: { orderId },
            relations: ['product', 'user'],
            order: { createdAt: 'DESC' },
        });
    }

    async verifyDownloadAccess(id: string, userId?: number): Promise<{
        canDownload: boolean;
        reason?: string;
        download?: DownloadEntity;
    }> {
        const download = await this.getDownloadById(id);

        // Check if active
        if (!download.isActive) {
            return {
                canDownload: false,
                reason: 'Download has been deactivated',
            };
        }

        // Check expiration
        if (new Date() > download.expiresAt) {
            return {
                canDownload: false,
                reason: 'Download link has expired',
            };
        }

        // Check download limit
        if (download.downloadCount >= download.maxDownloads) {
            return {
                canDownload: false,
                reason: `Download limit reached (${download.maxDownloads} downloads)`,
            };
        }

        // Check user ownership (if userId provided)
        if (userId && download.userId !== userId) {
            return {
                canDownload: false,
                reason: 'You do not have permission to access this download',
            };
        }

        return {
            canDownload: true,
            download,
        };
    }

    async incrementDownloadCount(id: string): Promise<DownloadEntity> {
        const download = await this.getDownloadById(id);

        // Verify access before incrementing
        const verification = await this.verifyDownloadAccess(id);
        if (!verification.canDownload) {
            throw new ForbiddenException(verification.reason);
        }

        download.downloadCount += 1;
        return await this.downloadRepository.save(download);
    }

    async generateSecureUrl(id: string): Promise<{ url: string; expiresAt: Date }> {
        const download = await this.getDownloadById(id);

        // Verify access
        const verification = await this.verifyDownloadAccess(id);
        if (!verification.canDownload) {
            throw new ForbiddenException(verification.reason);
        }

        // In production, you would generate a signed URL with expiration
        // For now, return the token-based URL
        const url = `/downloads/token/${download.downloadToken}/file`;

        return {
            url,
            expiresAt: download.expiresAt,
        };
    }

    async deactivateDownload(id: string): Promise<DownloadEntity> {
        const download = await this.getDownloadById(id);
        download.isActive = false;
        return await this.downloadRepository.save(download);
    }

    async cleanupExpiredDownloads(): Promise<number> {
        const result = await this.downloadRepository.delete({
            expiresAt: LessThan(new Date()),
        });

        return result.affected || 0;
    }

    private generateSecureToken(): string {
        return crypto.randomBytes(32).toString('hex');
    }

    async getAllDownloads(): Promise<DownloadEntity[]> {
        return await this.downloadRepository.find({
            relations: ['user', 'order', 'product'],
            order: { createdAt: 'DESC' },
        });
    }
}
