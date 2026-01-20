import { IsString, IsNotEmpty, IsOptional, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateLessonDto {
  @ApiProperty({
    description: 'The name of the lesson',
    example: 'Handling Requests',
    required: false,
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  name?: string;

  @ApiProperty({
    description: 'The order of the lesson within the topic',
    example: 2,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  order?: number;
}
