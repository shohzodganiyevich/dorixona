import { Injectable, NotFoundException } from "@nestjs/common";
import { CreatePharmacieDto } from "./dto/create-pharmacie.dto";
import { UpdatePharmacieDto } from "./dto/update-pharmacie.dto";
import { InjectModel } from "@nestjs/sequelize";
import { Pharmacie } from "./models/pharmacie.model";
import { District } from "../district/models/district.model";
import { RegionService } from "../region/region.service";

@Injectable()
export class PharmacieService {
  constructor(
    @InjectModel(Pharmacie) private readonly pharmacieModel: typeof Pharmacie,
    @InjectModel(District) private readonly districtModel: typeof District,
    private readonly regionService: RegionService
  ) {}
  async create(createPharmacieDto: CreatePharmacieDto) {
    const { regionId, districtId } = createPharmacieDto;
    await this.regionService.findOneById(regionId);
    const district = await this.districtModel.findByPk(districtId);
    if (!district) {
      throw new NotFoundException("Bunday district mavjud emas!");
    }
    return this.pharmacieModel.create(createPharmacieDto);
  }

  findAll() {
    return this.pharmacieModel.findAll({ include: { all: true } });
  }

  async findOne(id: number) {
    const pharmacie = await this.pharmacieModel.findByPk(id);
    if (!pharmacie) {
      throw new NotFoundException("Bunday pharmacie mavjud emas!");
    }
    return pharmacie;
  }

  async update(id: number, updatePharmacieDto: UpdatePharmacieDto) {
    const conditate = await this.pharmacieModel.findByPk(id);
    if (!conditate) {
      throw new NotFoundException("Bunday pharmacie mavjud emas!");
    }
    const pharmacie = await this.pharmacieModel.update(updatePharmacieDto, {
      where: { id },
      returning: true,
    });

    return pharmacie[1][0];
  }

  async remove(id: number) {
    const conditate = await this.pharmacieModel.destroy({ where: { id } });
    if (!conditate) {
      throw new NotFoundException("Bunday pharmacie mavjud emas!");
    }

    return { message: "Pharmacie o'chirildi", id };
  }
}
