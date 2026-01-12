import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderEntity, OrderStatus, PaymentStatus } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
    constructor(
        @InjectRepository(OrderEntity)
        private readonly orderRepository: Repository<OrderEntity>,
    ) { }

    async create(createOrderDto: CreateOrderDto): Promise<OrderEntity> {
        const totalAmount = createOrderDto.items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0,
        );

        const order = this.orderRepository.create({
            ...createOrderDto,
            totalAmount,
            status: OrderStatus.PENDING,
            paymentStatus: PaymentStatus.PENDING,
        });

        return await this.orderRepository.save(order);
    }

    async findAll(): Promise<OrderEntity[]> {
        return await this.orderRepository.find({
            relations: ['user'],
            order: { createdAt: 'DESC' },
        });
    }

    async findOne(id: string): Promise<OrderEntity> {
        const order = await this.orderRepository.findOne({
            where: { id },
            relations: ['user'],
        });
        if (!order) {
            throw new NotFoundException(`Order with ID ${id} not found`);
        }
        return order;
    }

    async updateStatus(id: string, status: OrderStatus): Promise<OrderEntity> {
        const order = await this.findOne(id);
        order.status = status;
        return await this.orderRepository.save(order);
    }

    async updatePaymentStatus(id: string, paymentStatus: PaymentStatus): Promise<OrderEntity> {
        const order = await this.findOne(id);
        order.paymentStatus = paymentStatus;
        return await this.orderRepository.save(order);
    }

    async remove(id: string): Promise<void> {
        const order = await this.findOne(id);
        await this.orderRepository.remove(order);
    }

    async toggleLike(id: string, isLiked: boolean): Promise<OrderEntity> {
        const order = await this.findOne(id);

        // Update like status
        const wasLiked = order.isLiked;
        order.isLiked = isLiked;

        // Update like count
        if (isLiked && !wasLiked) {
            order.likeCount += 1;
        } else if (!isLiked && wasLiked) {
            order.likeCount = Math.max(0, order.likeCount - 1);
        }

        return await this.orderRepository.save(order);
    }

    async getLikedOrders(): Promise<OrderEntity[]> {
        return await this.orderRepository.find({
            where: { isLiked: true },
            relations: ['user'],
            order: { createdAt: 'DESC' },
        });
    }
}
