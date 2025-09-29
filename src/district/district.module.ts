import { Module } from "@nestjs/common";
import { DistrictService } from "./district.service";
import { DistrictController } from "./district.controller";
import { SequelizeModule } from "@nestjs/sequelize";
import { District } from "./models/district.model";
import { Region } from "../region/models/region.model";
import { RegionModule } from "../region/region.module";
import { Pharmacie } from "../pharmacie/models/pharmacie.model";

@Module({
  imports: [
    SequelizeModule.forFeature([District, Region, Pharmacie]),
    RegionModule,
  ],
  controllers: [DistrictController],
  providers: [DistrictService],
})
export class DistrictModule {}
