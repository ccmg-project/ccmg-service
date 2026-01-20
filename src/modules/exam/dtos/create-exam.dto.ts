import { IsString, IsInt, IsArray, IsNotEmpty, Min } from 'class-validator';

export class CreateExamDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  courseId!: string;

  @IsArray()
  @IsString({ each: true }) 
  questions!: string[];

  @IsInt()
  @Min(0)
  durationMinutes!: number;
}