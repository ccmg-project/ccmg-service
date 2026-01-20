import { IsString, IsInt, IsObject, IsNotEmpty, Min } from 'class-validator';

export class CreateExamHistoryDto {
  @IsString()
  @IsNotEmpty()
  userId!: string;

  @IsString()
  @IsNotEmpty()
  examId!: string;

  @IsInt()
  @Min(0)
  score!: number;

  @IsInt()
  @Min(0)
  correctCount!: number;

  @IsInt()
  @Min(0)
  totalQuestions!: number;

  @IsInt()
  @Min(0)
  timeTakenSeconds!: number;

  @IsObject()
  userAnswers!: Record<string, string>; 
}