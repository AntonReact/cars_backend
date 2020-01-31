import { Entity, Column, PrimaryGeneratedColumn, BaseEntity } from 'typeorm';
import { IsNotEmpty, IsString, IsInt } from 'class-validator';

@Entity('manufacturers')
export class Manufacturer extends BaseEntity{

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  @IsNotEmpty()
  @IsString()
  name: string;

  @Column()
  @IsNotEmpty()
  @IsString()
  phone: string;

  @Column()
  @IsNotEmpty()
  @IsInt()
  siret: number;
}