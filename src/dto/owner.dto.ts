import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDate } from "class-validator";

export class OwnerDto {
  @ApiProperty()
  id?: String

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  name?: String

  @ApiProperty()
  @IsNotEmpty()
  @IsDate()
  purchaseDate?: Date
}