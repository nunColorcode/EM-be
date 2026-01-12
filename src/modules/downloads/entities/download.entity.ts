import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { OrderEntity } from '../../orders/entities/order.entity';
import { ProductEntity } from '../../products/entities/product.entity';

@Entity('downloads')
export class DownloadEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('uuid')
    orderId: string;

    @ManyToOne(() => OrderEntity)
    @JoinColumn({ name: 'orderId' })
    order: OrderEntity;

    @Column('uuid')
    productId: string;

    @ManyToOne(() => ProductEntity, { eager: true })
    @JoinColumn({ name: 'productId' })
    product: ProductEntity;

    @Column()
    userId: number;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'userId' })
    user: User;

    @Column()
    fileName: string;

    @Column()
    filePath: string;

    @Column('bigint', { nullable: true })
    fileSize: number;

    @Column({ unique: true })
    downloadToken: string;

    @Column({ default: 0 })
    downloadCount: number;

    @Column({ default: 5 })
    maxDownloads: number;

    @Column()
    expiresAt: Date;

    @Column({ default: true })
    isActive: boolean;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}
