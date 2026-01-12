import { IsString, IsArray, IsEnum, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../../../common/enums/role.enum';

export class CreateUserDto {
    @ApiProperty({ example: 'johndoe' })
    @IsString()
    @MinLength(3)
    username: string;

    @ApiProperty({ example: 'password123' })
    @IsString()
    @MinLength(6)
    password: string;

    @ApiProperty({ enum: Role, isArray: true, required: false })
    @IsArray()
    @IsEnum(Role, { each: true })
    roles?: Role[];
}
