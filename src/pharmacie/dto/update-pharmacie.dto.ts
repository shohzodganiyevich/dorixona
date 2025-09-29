import { PartialType } from '@nestjs/mapped-types';
import { CreatePharmacieDto } from './create-pharmacie.dto';

export class UpdatePharmacieDto extends PartialType(CreatePharmacieDto) {}
