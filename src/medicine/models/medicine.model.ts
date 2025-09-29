import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  Table,
} from "sequelize-typescript";
import { MedicineType } from "../../medicine-type/models/medicine-type.model";
import { Stock } from "../../stock/models/stock.model";

interface IMedicineCreationAttr {
  name: string;
  manufacturer: string;
  price: number;
  expiry_date: Date;
  info: string;
  medicineTypeId: number;
}

@Table({ tableName: "medicine" })
export class Medicine extends Model<Medicine, IMedicineCreationAttr> {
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

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  declare manufacturer: string;

  @Column({
    type: DataType.DECIMAL(10, 2),
    allowNull: false,
  })
  declare price: number;

  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
  })
  declare expiry_date: Date;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare info: string;

  @ForeignKey(() => MedicineType)
  @Column({
    type: DataType.INTEGER,
    onDelete: "CASCADE",
  })
  declare medicineTypeId: number;

  @BelongsTo(() => MedicineType)
  medicineType: MedicineType;

  @HasMany(()=>Stock)
  stocks:Stock[]
}
