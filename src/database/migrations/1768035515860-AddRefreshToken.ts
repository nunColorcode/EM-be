import { MigrationInterface, QueryRunner } from "typeorm";

export class AddRefreshToken1768035515860 implements MigrationInterface {
    name = 'AddRefreshToken1768035515860'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "hashedRefreshToken" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "hashedRefreshToken"`);
    }

}
