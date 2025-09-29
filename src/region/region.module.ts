import { Module } from "@nestjs/common";
import { RegionService } from "./region.service";
import { RegionController } from "./region.controller";
import { SequelizeModule } from "@nestjs/sequelize";
import { Region } from "./models/region.model";
import { District } from "../district/models/district.model";
import { Pharmacie } from "../pharmacie/models/pharmacie.model";

@Module({
  imports: [SequelizeModule.forFeature([Region, District, Pharmacie])],
  controllers: [RegionController],
  providers: [RegionService],
  exports: [RegionService],
})
export class RegionModule {}
