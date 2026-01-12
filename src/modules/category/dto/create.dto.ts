import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsEnum, IsNumber, IsOptional } from "class-validator";
import { CategoryStatus } from "../entities/category.entity";
export class CreateDto {
    @ApiProperty()
    @IsString()
    name: string;

    @ApiProperty()
    @IsString()
    description: string;

    @ApiProperty({ type: 'string', format: 'binary', required: false })
    @IsOptional()
    @IsString()
    image?: string;

    @ApiProperty()
    @IsString()
    itemsCount?: number;

    @ApiProperty()
    @IsEnum(CategoryStatus)
    status?: CategoryStatus;

}