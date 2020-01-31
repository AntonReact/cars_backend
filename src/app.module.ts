import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';

import { Car } from './entities/car.entity';
import { Manufacturer } from './entities/manufacturer.entity';
import { Owner } from './entities/owner.entity';

import { CarService } from './services/car.service';
import { OwnerService } from './services/owner.service';
import { ManufacturerService } from './services/manufacturer.service';

import CarController from './controllers/car.controller';
import OwnerController from './controllers/owner.controller';
import ManufacturerController from './controllers/manufacturer.controller';

const config:any = {
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",
  password: "password",
  database: "cars",
  entities: [Car, Manufacturer, Owner],
  synchronize: true
}

const imports = [
  TypeOrmModule.forRoot(config),
  ScheduleModule.forRoot(),
  TypeOrmModule.forFeature([Car]),
  TypeOrmModule.forFeature([Owner]),
  TypeOrmModule.forFeature([Manufacturer])
]

const providers = [
  CarService,
  OwnerService,
  ManufacturerService
]

const controllers = [
  CarController,
  OwnerController,
  ManufacturerController
]

@Module({ imports, providers, controllers })
export class AppModule {}
