import { Controller, Get, Post, Body, Param, ParseUUIDPipe, ParseIntPipe, Res, StreamableFile } from '@nestjs/common';
import { DownloadsService } from './downloads.service';
import { CreateDownloadDto } from './dto/create-download.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Response } from 'express';
import { createReadStream, existsSync } from 'fs';
import { join } from 'path';

@ApiTags('Downloads')
@Controller('downloads')
export class DownloadsController {
    constructor(private readonly downloadsService: DownloadsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a download record' })
    @ApiResponse({ status: 201, description: 'Download record created successfully.' })
    createDownload(@Body() createDownloadDto: CreateDownloadDto) {
        return this.downloadsService.createDownload(createDownloadDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all downloads' })
    @ApiResponse({ status: 200, description: 'Returns all downloads.' })
    getAllDownloads() {
        return this.downloadsService.getAllDownloads();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get download by ID' })
    @ApiResponse({ status: 200, description: 'Returns download details.' })
    getDownloadById(@Param('id', ParseUUIDPipe) id: string) {
        return this.downloadsService.getDownloadById(id);
    }

    @Get('token/:token')
    @ApiOperation({ summary: 'Get download by token' })
    @ApiResponse({ status: 200, description: 'Returns download details.' })
    getDownloadByToken(@Param('token') token: string) {
        return this.downloadsService.getDownloadByToken(token);
    }

    @Get('user/:userId')
    @ApiOperation({ summary: 'Get all downloads for a user' })
    @ApiResponse({ status: 200, description: 'Returns user downloads.' })
    getDownloadsByUser(@Param('userId', ParseIntPipe) userId: number) {
        return this.downloadsService.getDownloadsByUser(userId);
    }

    @Get('order/:orderId')
    @ApiOperation({ summary: 'Get all downloads for an order' })
    @ApiResponse({ status: 200, description: 'Returns order downloads.' })
    getDownloadsByOrder(@Param('orderId', ParseUUIDPipe) orderId: string) {
        return this.downloadsService.getDownloadsByOrder(orderId);
    }

    @Get(':id/verify')
    @ApiOperation({ summary: 'Verify download access' })
    @ApiResponse({ status: 200, description: 'Returns access verification result.' })
    verifyDownloadAccess(@Param('id', ParseUUIDPipe) id: string) {
        return this.downloadsService.verifyDownloadAccess(id);
    }

    @Get(':id/url')
    @ApiOperation({ summary: 'Generate secure download URL' })
    @ApiResponse({ status: 200, description: 'Returns secure download URL.' })
    generateSecureUrl(@Param('id', ParseUUIDPipe) id: string) {
        return this.downloadsService.generateSecureUrl(id);
    }

    @Post(':id/download')
    @ApiOperation({ summary: 'Download file and increment count' })
    @ApiResponse({ status: 200, description: 'File download initiated.' })
    async downloadFile(
        @Param('id', ParseUUIDPipe) id: string,
        @Res({ passthrough: true }) res: Response,
    ) {
        // Increment download count
        const download = await this.downloadsService.incrementDownloadCount(id);

        // Check if file exists
        const filePath = join(process.cwd(), download.filePath);
        if (!existsSync(filePath)) {
            throw new Error('File not found on server');
        }

        // Set response headers
        res.set({
            'Content-Type': 'application/octet-stream',
            'Content-Disposition': `attachment; filename="${download.fileName}"`,
        });

        // Stream the file
        const file = createReadStream(filePath);
        return new StreamableFile(file);
    }

    @Post('token/:token/file')
    @ApiOperation({ summary: 'Download file using token' })
    @ApiResponse({ status: 200, description: 'File download initiated.' })
    async downloadFileByToken(
        @Param('token') token: string,
        @Res({ passthrough: true }) res: Response,
    ) {
        const download = await this.downloadsService.getDownloadByToken(token);

        // Verify access
        const verification = await this.downloadsService.verifyDownloadAccess(download.id);
        if (!verification.canDownload) {
            throw new Error(verification.reason);
        }

        // Increment count
        await this.downloadsService.incrementDownloadCount(download.id);

        // Check if file exists
        const filePath = join(process.cwd(), download.filePath);
        if (!existsSync(filePath)) {
            throw new Error('File not found on server');
        }

        // Set response headers
        res.set({
            'Content-Type': 'application/octet-stream',
            'Content-Disposition': `attachment; filename="${download.fileName}"`,
        });

        // Stream the file
        const file = createReadStream(filePath);
        return new StreamableFile(file);
    }

    @Post(':id/deactivate')
    @ApiOperation({ summary: 'Deactivate a download' })
    @ApiResponse({ status: 200, description: 'Download deactivated.' })
    deactivateDownload(@Param('id', ParseUUIDPipe) id: string) {
        return this.downloadsService.deactivateDownload(id);
    }

    @Post('cleanup/expired')
    @ApiOperation({ summary: 'Cleanup expired downloads' })
    @ApiResponse({ status: 200, description: 'Expired downloads removed.' })
    async cleanupExpiredDownloads() {
        const count = await this.downloadsService.cleanupExpiredDownloads();
        return { message: `Removed ${count} expired downloads` };
    }
}
