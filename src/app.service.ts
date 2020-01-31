import { Injectable } from '@nestjs/common';
import { CarDto } from './dto/car.dto';
import { ManufacturerDto } from './dto/manufacturer.dto';
import { OwnerDto } from './dto/owner.dto';

type payloadType = OwnerDto | ManufacturerDto | CarDto

@Injectable()
export class AppService {
  public Entity: any
  constructor(Entity: any) {
    this.Entity = Entity
  }

  async find(input?: Object) {
    const find = input ? input : {};
    return await this.Entity.find(find);
  }

  async create(payload: payloadType) {
    const newItem = this.Entity.create(payload);
    return await this.Entity.save(newItem);
  }

  async update(id: String, payload: payloadType) {
    return await this.Entity.update(id, payload);
  }

  async delete(payload: payloadType) {
    const item = await this.find(payload);
    return await this.Entity.remove(item);
  }
}
