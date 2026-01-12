import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DownloadsService } from './downloads.service';
import { DownloadsController } from './downloads.controller';
import { DownloadEntity } from './entities/download.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([DownloadEntity]),
    ],
    controllers: [DownloadsController],
    providers: [DownloadsService],
    exports: [DownloadsService],
})
export class DownloadsModule { }
