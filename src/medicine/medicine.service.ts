import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateMedicineDto } from "./dto/create-medicine.dto";
import { UpdateMedicineDto } from "./dto/update-medicine.dto";
import { InjectModel } from "@nestjs/sequelize";
import { Medicine } from "./models/medicine.model";
import { MedicineType } from "../medicine-type/models/medicine-type.model";

@Injectable()
export class MedicineService {
  constructor(
    @InjectModel(Medicine) private readonly medicineModel: typeof Medicine,
    @InjectModel(MedicineType)
    private readonly medicineTypeModel: typeof MedicineType
  ) {}
  async create(createMedicineDto: CreateMedicineDto) {
    const { medicineTypeId } = createMedicineDto;
    const medicineType = await this.medicineTypeModel.findByPk(medicineTypeId);
    if (!medicineType) {
      throw new NotFoundException("Bunday medicine type mavjud emas!");
    }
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
