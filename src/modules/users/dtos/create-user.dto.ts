import { IsString, IsEmail, IsOptional, IsDateString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
    @ApiProperty({ example: 'user-123', description: 'Unique user identifier' })
    @IsString()
    @IsNotEmpty()
    uid!: string;

    @ApiProperty({ example: 'john_doe', description: 'Username' })
    @IsString()
    @IsNotEmpty()
    username!: string;

    @ApiProperty({ example: 'john@example.com', description: 'User email address' })
    @IsEmail()
    @IsNotEmpty()
    email!: string;

    @ApiProperty({ example: '1990-01-01', description: 'Date of birth', required: false })
    @IsOptional()
    @IsDateString()
    bod?: string;

    @ApiProperty({ example: 'male', description: 'Gender', required: false })
    @IsOptional()
    @IsString()
    gender?: string;

    @ApiProperty({ example: 'Johnny', description: 'Nickname', required: false })
    @IsOptional()
    @IsString()
    nickname?: string;

    @ApiProperty({ example: 'https://example.com/avatar.jpg', description: 'Avatar URL', required: false })
    @IsOptional()
    @IsString()
    avatarUrl?: string;

    @ApiProperty({ example: 'Software Engineer', description: 'Occupation', required: false })
    @IsOptional()
    @IsString()
    occupation?: string;
}
