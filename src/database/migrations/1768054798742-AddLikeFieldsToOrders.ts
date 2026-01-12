import { MigrationInterface, QueryRunner } from "typeorm";

export class AddLikeFieldsToOrders1768054798742 implements MigrationInterface {
    name = 'AddLikeFieldsToOrders1768054798742'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "orders" ADD "isLiked" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "orders" ADD "likeCount" integer NOT NULL DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "orders" DROP COLUMN "likeCount"`);
        await queryRunner.query(`ALTER TABLE "orders" DROP COLUMN "isLiked"`);
    }

}
