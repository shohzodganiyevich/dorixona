import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateRegionDto } from "./dto/create-region.dto";
import { UpdateRegionDto } from "./dto/update-region.dto";
import { InjectModel } from "@nestjs/sequelize";
import { Region } from "./models/region.model";

@Injectable()
export class RegionService {
  constructor(
    @InjectModel(Region) private readonly regionModel: typeof Region
  ) {}

  async create(createRegionDto: CreateRegionDto): Promise<Region> {
    const newRegion = await this.regionModel.create(createRegionDto);
    return newRegion;
  }

  findAll(): Promise<Region[]> {
    return this.regionModel.findAll({ include: { all: true } });
  }

  async findOneById(id: number): Promise<Region | null> {
    const region = await this.regionModel.findByPk(id);
    if (!region) {
      throw new NotFoundException("Bunday region mavjud emas!");
    }
    return region;
  }

  findOneByName(name: string): Promise<Region | null> {
    return this.regionModel.findOne({ where: { name } });
  }

  async update(id: number, updateRegionDto: UpdateRegionDto) {
    const conditate = await this.regionModel.findByPk(id);
    if (!conditate) {
      return { message: "Bunday idli region mavjud emas" };
    }
    const region = await this.regionModel.update(updateRegionDto, {
      where: { id },
      returning: true,
    });
    return region[1][0];
  }

  async remove(id: number) {
    const delCount = await this.regionModel.destroy({ where: { id } });
    if (!delCount) {
      return { message: "Bunday region mavjud emas" };
    }
    return { message: "Region o'chirildi", id };
  }
}
