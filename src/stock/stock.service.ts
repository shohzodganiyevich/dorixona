import { Injectable } from "@nestjs/common";
import { CreateStockDto } from "./dto/create-stock.dto";
import { UpdateStockDto } from "./dto/update-stock.dto";
import { InjectModel } from "@nestjs/sequelize";
import { Stock } from "./models/stock.model";

@Injectable()
export class StockService {
  constructor(@InjectModel(Stock) private readonly stockModel: typeof Stock) {}

  create(createStockDto: CreateStockDto) {
    return this.stockModel.create(createStockDto);
  }

  findAll() {
    return this.stockModel.findAll({ include: { all: true } });
  }

  findOne(id: number) {
    return this.stockModel.findByPk(id);
  }

  async update(id: number, updateStockDto: UpdateStockDto) {
    const stock = await this.stockModel.update(updateStockDto, {
      where: { id },
      returning: true,
    });

    return stock[1][0];
  }

  async remove(id: number) {
    const delCount = await this.stockModel.destroy({ where: { id } });
    if (!delCount) {
      return { message: "Bunday stock mavjud emas" };
    }
    return { message: "Stock o'chirildi", id };
  }
}
