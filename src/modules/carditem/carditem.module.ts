import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarditemService } from './carditem.service';
import { CarditemController } from './carditem.controller';
import { CartItemEntity } from './entities/cart-item.entity';
import { ProductEntity } from '../products/entities/product.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([CartItemEntity, ProductEntity]),
    ],
    controllers: [CarditemController],
    providers: [CarditemService],
    exports: [CarditemService],
})
export class CarditemModule { }
