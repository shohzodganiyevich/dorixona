import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { SequelizeModule } from "@nestjs/sequelize";
import { RegionModule } from './region/region.module';
import { DistrictModule } from './district/district.module';
import { MedicineTypeModule } from './medicine-type/medicine-type.module';
import { MedicineModule } from './medicine/medicine.module';
import { PharmacieModule } from './pharmacie/pharmacie.module';
import { StockModule } from './stock/stock.module';

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: ".env", isGlobal: true }),
    SequelizeModule.forRoot({
      dialect: "postgres",
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadModels: true,
      sync: { alter: true },
    }),
    RegionModule,
    DistrictModule,
    MedicineTypeModule,
    MedicineModule,
    PharmacieModule,
    StockModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
