import { Module } from "@nestjs/common";
import { MedicineService } from "./medicine.service";
import { MedicineController } from "./medicine.controller";
import { SequelizeModule } from "@nestjs/sequelize";
import { Medicine } from "./models/medicine.model";
import { MedicineType } from "../medicine-type/models/medicine-type.model";

@Module({
  imports: [SequelizeModule.forFeature([Medicine, MedicineType])],
  controllers: [MedicineController],
  providers: [MedicineService],
})
export class MedicineModule {}
