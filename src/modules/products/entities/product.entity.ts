import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('products')
export class ProductEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'product_name' })
    productName: string;

    @Column('decimal', { precision: 10, scale: 2 })
    price: number;

    @Column({ name: 'product_code', unique: true })
    productCode: string;

    @Column()
    version: string;

    @Column({ name: 'link_code' }) // mapped from linkcode
    linkcode: string;

    @Column('text')
    description: string;

    @Column()
    image: string;

    @Column()
    category: string;

    @Column()
    brand: string;

    @Column('int')
    stock: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}
