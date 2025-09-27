import { Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { Medicine } from "../../medicine/models/medicine.model";

interface IMedicineTypeCreationAttr {
  name: string;
}

@Table({ tableName: "medicine_type" })
export class MedicineType extends Model<
  MedicineType,
  IMedicineTypeCreationAttr
> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  declare name: string;

  @HasMany(() => Medicine)
  medicines: Medicine[];
}
