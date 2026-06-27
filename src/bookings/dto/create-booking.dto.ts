import {
  IsInt,
  IsDateString,
  IsString,
  IsNotEmpty,
  MinLength,
} from 'class-validator';

export class CreateBookingDto {

  @IsInt()
  resourceId: number;

  @IsInt()
  userId: number;


  @IsDateString()
  start: string;


  @IsDateString()
  end: string;


  @IsString()
  purpose: string;

}