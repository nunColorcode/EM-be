import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaymentEntity, PaymentStatus } from './entities/payment.entity';
import { CreatePaymentDto } from './dto/create-payment.dto';

@Injectable()
export class PaymentsService {
    constructor(
        @InjectRepository(PaymentEntity)
        private readonly paymentRepository: Repository<PaymentEntity>,
    ) { }

    async createPayment(createPaymentDto: CreatePaymentDto): Promise<PaymentEntity> {
        const payment = this.paymentRepository.create({
            ...createPaymentDto,
            status: PaymentStatus.PENDING,
        });

        return await this.paymentRepository.save(payment);
    }

    async processPayment(id: string): Promise<PaymentEntity> {
        const payment = await this.getPaymentById(id);

        if (payment.status !== PaymentStatus.PENDING) {
            throw new BadRequestException(
                `Payment cannot be processed. Current status: ${payment.status}`
            );
        }

        // Update status to processing
        payment.status = PaymentStatus.PROCESSING;
        await this.paymentRepository.save(payment);

        // Simulate payment processing (in real app, integrate with payment gateway)
        try {
            // Simulate payment gateway call
            const transactionId = `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

            // Simulate success (90% success rate for demo)
            const isSuccess = Math.random() > 0.1;

            if (isSuccess) {
                payment.status = PaymentStatus.COMPLETED;
                payment.transactionId = transactionId;
            } else {
                payment.status = PaymentStatus.FAILED;
            }

            return await this.paymentRepository.save(payment);
        } catch (error) {
            payment.status = PaymentStatus.FAILED;
            await this.paymentRepository.save(payment);
            throw new BadRequestException('Payment processing failed');
        }
    }

    async getPaymentById(id: string): Promise<PaymentEntity> {
        const payment = await this.paymentRepository.findOne({
            where: { id },
            relations: ['user', 'order'],
        });

        if (!payment) {
            throw new NotFoundException(`Payment with ID ${id} not found`);
        }

        return payment;
    }

    async getPaymentsByUser(userId: number): Promise<PaymentEntity[]> {
        return await this.paymentRepository.find({
            where: { userId },
            relations: ['order'],
            order: { createdAt: 'DESC' },
        });
    }

    async getPaymentsByOrder(orderId: string): Promise<PaymentEntity[]> {
        return await this.paymentRepository.find({
            where: { orderId },
            relations: ['user'],
            order: { createdAt: 'DESC' },
        });
    }

    async updatePaymentStatus(
        id: string,
        status: PaymentStatus,
        transactionId?: string,
    ): Promise<PaymentEntity> {
        const payment = await this.getPaymentById(id);

        payment.status = status;
        if (transactionId) {
            payment.transactionId = transactionId;
        }

        return await this.paymentRepository.save(payment);
    }

    async refundPayment(id: string): Promise<PaymentEntity> {
        const payment = await this.getPaymentById(id);

        if (payment.status !== PaymentStatus.COMPLETED) {
            throw new BadRequestException(
                `Only completed payments can be refunded. Current status: ${payment.status}`
            );
        }

        // Simulate refund processing
        payment.status = PaymentStatus.REFUNDED;

        // In real app, call payment gateway refund API
        const refundTransactionId = `rfnd_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        payment.transactionId = refundTransactionId;

        return await this.paymentRepository.save(payment);
    }

    async getAllPayments(): Promise<PaymentEntity[]> {
        return await this.paymentRepository.find({
            relations: ['user', 'order'],
            order: { createdAt: 'DESC' },
        });
    }
}
