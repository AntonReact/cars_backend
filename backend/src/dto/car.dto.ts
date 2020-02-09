import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsInt, IsArray, IsDate, ValidateNested } from 'class-validator';

export class CarDto {

  @ApiProperty()
  id?: String

  @ApiProperty()
  @IsNotEmpty()
  @IsInt()
  manufacturer: Number

  @ApiProperty()
  @IsNotEmpty()
  @IsInt()
  price?: Number

  @ApiProperty()
  @IsNotEmpty()
  @IsDate()
  firstRegistrationDate?: Date

  @ApiProperty()
  @IsNotEmpty()
  @IsArray()
  owners?: Number[]
}