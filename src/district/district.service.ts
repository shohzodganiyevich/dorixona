import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateDistrictDto } from "./dto/create-district.dto";
import { UpdateDistrictDto } from "./dto/update-district.dto";
import { District } from "./models/district.model";
import { InjectModel } from "@nestjs/sequelize";
import { RegionService } from "../region/region.service";

@Injectable()
export class DistrictService {
  constructor(
    @InjectModel(District) private readonly districtModel: typeof District,
    private readonly regionService: RegionService
  ) {}

  async create(createDistrictDto: CreateDistrictDto) {
    const { regionId } = createDistrictDto;
    await this.regionService.findOneById(regionId);
    return this.districtModel.create(createDistrictDto);
  }

  findAll() {
    return this.districtModel.findAll({ include: { all: true } });
  }

  async findOne(id: number) {
    const district = await this.districtModel.findByPk(id);
    if (!district) {
      return { message: "Bunday district mavjud emas" };
    }
    return district;
  }

  async update(id: number, updateDistrictDto: UpdateDistrictDto) {
    const conditate = await this.districtModel.findByPk(id);
    if (!conditate) {
      return { message: "Bunday district mavjud emas" };
    }
    const district = await this.districtModel.update(updateDistrictDto, {
      where: { id },
      returning: true,
    });
    return district[1][0];
  }

  async remove(id: number) {
    const delCount = await this.districtModel.destroy({ where: { id } });
    if (!delCount) {
      return { message: "Bunday district mavjud emas" };
    }
    return { message: "District o'chirildi", id };
  }
}
