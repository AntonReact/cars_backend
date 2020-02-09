import { Injectable, PipeTransform, ArgumentMetadata, BadRequestException } from "@nestjs/common";
import { validate } from "class-validator";
import { plainToClass } from 'class-transformer';
import { mapErrors } from "./utils/mapErrors";
import { OwnerDto } from "src/dto/owner.dto";

@Injectable()
export class OwnerValidationPipe implements PipeTransform {
  async transform(input: OwnerDto, { metatype }: ArgumentMetadata) {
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

  private reformInput = (input) => {
      const purchaseDate = new Date(input.purchaseDate);

      return {
        ...input,
        purchaseDate
      };
  }

  private toValidate(metatype: Function): boolean {
    const types: Function[] = [String, Boolean, Number, Array, Object];
    return !types.includes(metatype);
  }
}