import { IsNumber, IsUUID, IsOptional, IsString, Min, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePaymentDto {
    @ApiProperty({ description: 'Order ID (UUID)', required: false })
    @IsOptional()
    @IsUUID()
    orderId?: string;

    @ApiProperty({ description: 'User ID' })
    @IsNumber()
    userId: number;

    @ApiProperty({ description: 'Payment amount' })
    @IsNumber()
    @Min(0.01)
    amount: number;

    @ApiProperty({ description: 'Currency code', required: false, default: 'USD' })
    @IsOptional()
    @IsString()
    currency?: string;

    @ApiProperty({ description: 'Payment method (e.g., stripe, paypal, card)' })
    @IsString()
    paymentMethod: string;

    @ApiProperty({ description: 'Additional payment metadata', required: false })
    @IsOptional()
    @IsObject()
    metadata?: any;
}
