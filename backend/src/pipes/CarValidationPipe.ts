import { Injectable, PipeTransform, ArgumentMetadata, BadRequestException } from "@nestjs/common";
import { validate } from "class-validator";
import { plainToClass } from 'class-transformer';
import { mapErrors } from "./utils/mapErrors";
import { CarDto } from "src/dto/car.dto";


@Injectable()
export class CarValidationPipe implements PipeTransform {

  async transform(input: CarDto, { metatype }: ArgumentMetadata) {
    if (!metatype || !this.toValidate(metatype)) {
      return input;
    }

    const plainedInput = plainToClass(metatype, this.reformInput(input));
    const errors = await validate(plainedInput);

    if (errors.length > 0) {
      throw new BadRequestException(mapErrors(errors));
    }

    return input;
  }

  private reformNumber(value: String):number | null {
    return +value || null;
  }

  private reformDate(value: Date):Date {
    return new Date(value);
  }

  private reformInput = (input) => {
      const firstRegistrationDate = this.reformDate(input.firstRegistrationDate);
      const manufacturer = this.reformNumber(input.manufacturer);
      const price = this.reformNumber(input.price);

      return {
        ...input,
        manufacturer,
        price,
        firstRegistrationDate
      };
  }

  private toValidate(metatype: Function): boolean {
    const types: Function[] = [String, Boolean, Number, Array, Object];
    return !types.includes(metatype);
  }
}