import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateDownloadsTable1768057142295 implements MigrationInterface {
    name = 'CreateDownloadsTable1768057142295'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "downloads" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "orderId" uuid NOT NULL, "productId" uuid NOT NULL, "userId" integer NOT NULL, "fileName" character varying NOT NULL, "filePath" character varying NOT NULL, "fileSize" bigint, "downloadToken" character varying NOT NULL, "downloadCount" integer NOT NULL DEFAULT '0', "maxDownloads" integer NOT NULL DEFAULT '5', "expiresAt" TIMESTAMP NOT NULL, "isActive" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_8b41cc7eb6c8cc8f484872cbd4d" UNIQUE ("downloadToken"), CONSTRAINT "PK_60f7fa2aa9b7138737ab957a436" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "downloads" ADD CONSTRAINT "FK_f174f7e3a22e29a9a2dd9a5eadb" FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "downloads" ADD CONSTRAINT "FK_bed1da87ba2af7c50a8d8d88f52" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "downloads" ADD CONSTRAINT "FK_1918cb1ca824edb4d23c7f4471d" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "downloads" DROP CONSTRAINT "FK_1918cb1ca824edb4d23c7f4471d"`);
        await queryRunner.query(`ALTER TABLE "downloads" DROP CONSTRAINT "FK_bed1da87ba2af7c50a8d8d88f52"`);
        await queryRunner.query(`ALTER TABLE "downloads" DROP CONSTRAINT "FK_f174f7e3a22e29a9a2dd9a5eadb"`);
        await queryRunner.query(`DROP TABLE "downloads"`);
    }

}
