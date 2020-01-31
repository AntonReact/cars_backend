import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsNumber } from "class-validator";

export class ManufacturerDto {
  @ApiProperty()
  id?: String

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  name?: String

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  phone?: String

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  siret?: Number
}