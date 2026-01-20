import { IsString, IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateLessonDto {
  @ApiProperty({
    description: 'The name of the lesson',
    example: 'What is a Controller?',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    description: 'The ID of the topic this lesson belongs to',
    example: '60c72b9a9d1d2c001f2b6d4e',
  })
  @IsString()
  @IsNotEmpty()
  topicId!: string;

  @ApiProperty({
    description: 'The order of the lesson within the topic',
    example: 1,
  })
  @IsNumber()
  order!: number;
}
