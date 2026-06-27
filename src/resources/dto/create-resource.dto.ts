import {
  IsInt,
  IsDateString,
  IsString,
  IsNotEmpty,
  MinLength,
} from 'class-validator';

export class CreateResourceDto {
    @IsInt()
    managerId: number;

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    type: string;

    @IsString()
    description: string;
}
