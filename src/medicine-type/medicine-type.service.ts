import { Injectable } from "@nestjs/common";
import { CreateMedicineTypeDto } from "./dto/create-medicine-type.dto";
import { UpdateMedicineTypeDto } from "./dto/update-medicine-type.dto";
import { InjectModel } from "@nestjs/sequelize";
import { MedicineType } from "./models/medicine-type.model";

@Injectable()
export class MedicineTypeService {
  constructor(
    @InjectModel(MedicineType)
    private readonly medicineTypeModel: typeof MedicineType
  ) {}

  create(createMedicineTypeDto: CreateMedicineTypeDto) {
    return this.medicineTypeModel.create(createMedicineTypeDto);
  }

  findAll() {
    return this.medicineTypeModel.findAll({ include: { all: true } });
  }

  async findOne(id: number) {
    const conditate = await this.medicineTypeModel.findByPk(id);
    if (!conditate) {
      return { message: "Bunday medicine type mavjud emas" };
    }
    return conditate;
  }

  async update(id: number, updateMedicineTypeDto: UpdateMedicineTypeDto) {
    const conditate = await this.medicineTypeModel.findByPk(id);
    if (!conditate) {
      return { message: "Bunday medicine type mavjud emas" };
    }
    const medicineType = await this.medicineTypeModel.update(
      updateMedicineTypeDto,
      { where: { id }, returning: true }
    );
    return medicineType[1][0];
  }

  async remove(id: number) {
    const delCount = await this.medicineTypeModel.destroy({ where: { id } });
    if (!delCount) {
      return { message: "Bunday medicine type mavjud emas" };
    }
    return { message: "Medicine type o'chirildi", id };
  }
}
