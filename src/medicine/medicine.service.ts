import { Injectable } from "@nestjs/common";
import { CreateMedicineDto } from "./dto/create-medicine.dto";
import { UpdateMedicineDto } from "./dto/update-medicine.dto";
import { InjectModel } from "@nestjs/sequelize";
import { Medicine } from "./models/medicine.model";

@Injectable()
export class MedicineService {
  constructor(
    @InjectModel(Medicine) private readonly medicineModel: typeof Medicine
  ) {}
  create(createMedicineDto: CreateMedicineDto) {
    return this.medicineModel.create(createMedicineDto);
  }

  findAll() {
    return this.medicineModel.findAll({ include: { all: true } });
  }

  async findOne(id: number) {
    const conditate = await this.medicineModel.findByPk(id);
    if (!conditate) {
      return { message: "Bunday medicine mavjud emas" };
    }
    return conditate;
  }

  async update(id: number, updateMedicineDto: UpdateMedicineDto) {
    const conditate = await this.medicineModel.findByPk(id);
    if (!conditate) {
      return { message: "Bunday medicine mavjud emas" };
    }

    const medicine = await this.medicineModel.update(updateMedicineDto, {
      where: { id },
      returning: true,
    });
    return medicine[1][0];
  }

  async remove(id: number) {
    const delCount = await this.medicineModel.destroy({ where: { id } });
    if (!delCount) {
      return { message: "Bunday medicine mavjud emas" };
    }
    return { message: "Medicine o'chirildi", id };
  }
}
