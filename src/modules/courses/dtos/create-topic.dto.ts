import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTopicDto {
  @ApiProperty({
    description: 'The name of the topic',
    example: 'Introduction to Controllers',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    description: 'The ID of the course this topic belongs to',
    example: '60c72b9a9d1d2c001f2b6d4d',
  })
  @IsString()
  @IsNotEmpty()
  courseId!: string;
}
