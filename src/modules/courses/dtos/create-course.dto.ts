import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCourseDto {
  @ApiProperty({
    description: 'The name of the course',
    example: 'NestJS Fundamentals',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;
}