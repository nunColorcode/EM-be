import { PartialType } from '@nestjs/swagger';
import { CreateDto } from './create.dto';

export class UpdateCategoryDto extends PartialType(CreateDto) { }
