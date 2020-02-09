import { Injectable } from '@nestjs/common';
import * as moment from 'moment';
import { Cron } from '@nestjs/schedule';
import { Car } from '../entities/car.entity';
import { AppService } from '../app.service';
import { CarDto } from '../dto/car.dto';
import { Owner } from '../entities/owner.entity';
import { MONTHLY, MINUTELY } from '../constants';

@Injectable()
export class CarService extends AppService {
  constructor() {
    super(Car)
  }
  async find(input?: CarDto) {
    const find:CarDto = { ...input };
    delete find.id;
    const joined = this.Entity.createQueryBuilder('cars').leftJoinAndSelect('cars.manufacturer', 'manufacturers').leftJoinAndSelect('cars.owners', 'owners');
    return input && input.id ? await joined.where(find).andWhereInIds(input.id).getMany() : await joined.where(find).getMany();
  }
  async create(payload: CarDto) {
    const input = { ...payload, owners: payload.owners.map((id) => ({ id: +id }))};
    const newCar = this.Entity.create(input);

    return await this.Entity.save(newCar);;
  }

  @Cron(MONTHLY)
  async expiredUsers() {
    const expireDate = moment().subtract(18, 'month');
    const owners = await Owner.find();

    const expired = owners.filter((owner) => {
      const purchaseDate = moment(owner.purchaseDate);
      const isExpired = purchaseDate.isBefore(expireDate);

      return isExpired;
    });
    expired.length > 0 && Owner.remove(expired);
  }
}
