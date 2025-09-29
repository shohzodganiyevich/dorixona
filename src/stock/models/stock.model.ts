import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from "sequelize-typescript";
import { Pharmacie } from "../../pharmacie/models/pharmacie.model";
import { Medicine } from "../../medicine/models/medicine.model";

interface IStockCreationAttr {
  pharmacieId: number;
  medicineId: number;
  quantity: number;
}

@Table({ tableName: "stock" })
export class Stock extends Model<Stock, IStockCreationAttr> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @ForeignKey(() => Pharmacie)
  @Column({
    type: DataType.INTEGER,
    onDelete: "CASCADE",
  })
  declare pharmacieId: number;

  @BelongsTo(() => Pharmacie)
  pharmacie: Pharmacie;

  @ForeignKey(() => Medicine)
  @Column({
    type: DataType.INTEGER,
    onDelete: "CASCADE",
  })
  declare medicineId: number;

  @BelongsTo(() => Medicine)
  medicine: Medicine;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare quantity: number;
}
