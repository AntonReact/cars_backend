import { Entity, Column, PrimaryGeneratedColumn, BaseEntity } from 'typeorm';
import { IsNotEmpty, IsDate, IsString } from 'class-validator';

@Entity('owners')
export class Owner extends BaseEntity {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  @IsNotEmpty()
  @IsString()
  name: String;

  @Column()
  @IsNotEmpty()
  @IsDate()
  purchaseDate: Date;
}