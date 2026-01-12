import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CartItemEntity } from './entities/cart-item.entity';
import { ProductEntity } from '../products/entities/product.entity';
import { AddToCartDto } from './dto/add-to-cart.dto';

@Injectable()
export class CarditemService {
    constructor(
        @InjectRepository(CartItemEntity)
        private readonly cartItemRepository: Repository<CartItemEntity>,
        @InjectRepository(ProductEntity)
        private readonly productRepository: Repository<ProductEntity>,
    ) { }

    async addToCart(addToCartDto: AddToCartDto): Promise<CartItemEntity> {
        const { userId, productId, quantity = 1 } = addToCartDto;

        // Verify product exists
        const product = await this.productRepository.findOne({
            where: { id: productId },
        });

        if (!product) {
            throw new NotFoundException(`Product with ID ${productId} not found`);
        }

        // Check if product has sufficient stock
        if (product.stock < quantity) {
            throw new BadRequestException(`Insufficient stock. Available: ${product.stock}`);
        }

        // Check if item already exists in cart
        const existingCartItem = await this.cartItemRepository.findOne({
            where: { userId, productId },
        });

        if (existingCartItem) {
            // Update quantity if item exists
            const newQuantity = existingCartItem.quantity + quantity;

            if (product.stock < newQuantity) {
                throw new BadRequestException(`Insufficient stock. Available: ${product.stock}`);
            }

            existingCartItem.quantity = newQuantity;
            return await this.cartItemRepository.save(existingCartItem);
        }

        // Create new cart item
        const cartItem = this.cartItemRepository.create({
            userId,
            productId,
            quantity,
            price: product.price,
        });

        return await this.cartItemRepository.save(cartItem);
    }

    async getCartItems(userId: number): Promise<CartItemEntity[]> {
        return await this.cartItemRepository.find({
            where: { userId },
            relations: ['product'],
            order: { createdAt: 'DESC' },
        });
    }

    async updateQuantity(id: string, quantity: number): Promise<CartItemEntity> {
        const cartItem = await this.cartItemRepository.findOne({
            where: { id },
            relations: ['product'],
        });

        if (!cartItem) {
            throw new NotFoundException(`Cart item with ID ${id} not found`);
        }

        // Check stock availability
        if (cartItem.product.stock < quantity) {
            throw new BadRequestException(
                `Insufficient stock. Available: ${cartItem.product.stock}`
            );
        }

        cartItem.quantity = quantity;
        return await this.cartItemRepository.save(cartItem);
    }

    async removeFromCart(id: string): Promise<void> {
        const cartItem = await this.cartItemRepository.findOne({
            where: { id },
        });

        if (!cartItem) {
            throw new NotFoundException(`Cart item with ID ${id} not found`);
        }

        await this.cartItemRepository.remove(cartItem);
    }

    async clearCart(userId: number): Promise<void> {
        await this.cartItemRepository.delete({ userId });
    }

    async getCartTotal(userId: number): Promise<{ total: number; itemCount: number }> {
        const cartItems = await this.getCartItems(userId);

        const total = cartItems.reduce(
            (sum, item) => sum + Number(item.price) * item.quantity,
            0
        );

        const itemCount = cartItems.reduce(
            (sum, item) => sum + item.quantity,
            0
        );

        return { total, itemCount };
    }
}
