import {
  IsInt,
  IsDateString,
  IsString,
  IsNotEmpty,
  MinLength,
  IsDate,
} from 'class-validator';

export class CreateNotificationDto {
    @IsString()
    @IsNotEmpty()
    type: string;

    @IsString()
    text: string;

    @IsDateString()
    createdAt: string;
}
