import { IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateOrderLikeDto {
    @ApiProperty({ description: 'Like status for the order' })
    @IsBoolean()
    isLiked: boolean;
}
