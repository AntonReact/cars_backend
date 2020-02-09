import { Controller, UsePipes, UseInterceptors } from '@nestjs/common';
import { ApiTags, ApiOkResponse } from '@nestjs/swagger';
import { Get, Post, Body, Query, Delete, Put } from '@nestjs/common';
import { CarDto } from '../dto/car.dto';
import { CarService } from '../services/car.service';
import { CarValidationPipe } from 'src/pipes/CarValidationPipe';
import { DiscountInterceptor } from 'src/interceptors/DiscountInterceptor';

@ApiTags('Cars')
@Controller('cars')
@UseInterceptors(DiscountInterceptor)
class CarController {
  service = new CarService();

  @Get()
  @ApiOkResponse({ type: CarDto, isArray: true })
  async find(@Query() params: CarDto):Promise<Object[]> {
    return await this.service.find(params);
  }

  @Get()
  @ApiOkResponse({ type: CarDto, isArray: true })
  async getAll():Promise<Object[]> {
    return await this.service.find();
  }

  @Post()
  @ApiOkResponse({ type: CarDto, isArray: true })
  @UsePipes(CarValidationPipe)
  create(@Body() payload: CarDto) {
    return this.service.create(payload);
  }

  @Put()
  @ApiOkResponse({ type: CarDto, isArray: true })
  @UsePipes(CarValidationPipe)
  async update(@Body() payload: CarDto) {
    const res = await this.service.update(payload.id, payload);
    return { changed: !!res.raw.changedRows };
  }

  @Delete()
  @ApiOkResponse({ type: CarDto, isArray: true })
  delete(@Body() payload: CarDto) {
    return this.service.delete(payload);
  }
}

export default CarController;
