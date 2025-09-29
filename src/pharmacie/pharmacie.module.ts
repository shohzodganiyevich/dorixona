import { Module } from "@nestjs/common";
import { PharmacieService } from "./pharmacie.service";
import { PharmacieController } from "./pharmacie.controller";
import { SequelizeModule } from "@nestjs/sequelize";
import { Pharmacie } from "./models/pharmacie.model";
import { District } from "../district/models/district.model";
import { Region } from "../region/models/region.model";
import { RegionModule } from "../region/region.module";
import { Stock } from "../stock/models/stock.model";

@Module({
  imports: [
    SequelizeModule.forFeature([Pharmacie, District, Region, Stock]),
    RegionModule,
  ],
  controllers: [PharmacieController],
  providers: [PharmacieService],
})
export class PharmacieModule {}
