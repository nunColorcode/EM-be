import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateProductsTable1768038070653 implements MigrationInterface {
    name = 'CreateProductsTable1768038070653'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "products" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "product_name" character varying NOT NULL, "price" numeric(10,2) NOT NULL, "product_code" character varying NOT NULL, "version" character varying NOT NULL, "link_code" character varying NOT NULL, "description" text NOT NULL, "image" character varying NOT NULL, "category" character varying NOT NULL, "brand" character varying NOT NULL, "stock" integer NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_70b3f77ca8de13149b7f08d725c" UNIQUE ("product_code"), CONSTRAINT "PK_0806c755e0aca124e67c0cf6d7d" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "products"`);
    }

}
