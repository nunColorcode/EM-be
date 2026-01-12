import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PaymentStatus } from '../entities/payment.entity';

export class UpdatePaymentStatusDto {
    @ApiProperty({ enum: PaymentStatus, description: 'Payment status' })
    @IsEnum(PaymentStatus)
    status: PaymentStatus;

    @ApiProperty({ description: 'Transaction ID from payment gateway', required: false })
    @IsOptional()
    @IsString()
    transactionId?: string;
}
