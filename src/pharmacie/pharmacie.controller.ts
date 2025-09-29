import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PharmacieService } from './pharmacie.service';
import { CreatePharmacieDto } from './dto/create-pharmacie.dto';
import { UpdatePharmacieDto } from './dto/update-pharmacie.dto';

@Controller('pharmacie')
export class PharmacieController {
  constructor(private readonly pharmacieService: PharmacieService) {}

  @Post()
  create(@Body() createPharmacieDto: CreatePharmacieDto) {
    return this.pharmacieService.create(createPharmacieDto);
  }

  @Get()
  findAll() {
    return this.pharmacieService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pharmacieService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePharmacieDto: UpdatePharmacieDto) {
    return this.pharmacieService.update(+id, updatePharmacieDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.pharmacieService.remove(+id);
  }
}
