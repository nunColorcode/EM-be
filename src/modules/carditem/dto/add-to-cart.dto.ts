import { IsNumber, IsUUID, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AddToCartDto {
    @ApiProperty({ description: 'User ID' })
    @IsNumber()
    userId: number;

    @ApiProperty({ description: 'Product ID (UUID)' })
    @IsUUID()
    productId: string;

    @ApiProperty({ description: 'Quantity of items', required: false, default: 1 })
    @IsOptional()
    @IsNumber()
    @Min(1)
    quantity?: number;
}
