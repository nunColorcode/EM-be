import { IsNumber, IsUUID, IsString, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDownloadDto {
    @ApiProperty({ description: 'Order ID (UUID)' })
    @IsUUID()
    orderId: string;

    @ApiProperty({ description: 'Product ID (UUID)' })
    @IsUUID()
    productId: string;

    @ApiProperty({ description: 'User ID' })
    @IsNumber()
    userId: number;

    @ApiProperty({ description: 'File name' })
    @IsString()
    fileName: string;

    @ApiProperty({ description: 'File path on server' })
    @IsString()
    filePath: string;

    @ApiProperty({ description: 'File size in bytes', required: false })
    @IsOptional()
    @IsNumber()
    fileSize?: number;

    @ApiProperty({ description: 'Maximum download attempts', required: false, default: 5 })
    @IsOptional()
    @IsNumber()
    @Min(1)
    maxDownloads?: number;

    @ApiProperty({ description: 'Days until expiration', required: false, default: 30 })
    @IsOptional()
    @IsNumber()
    @Min(1)
    expiryDays?: number;
}
