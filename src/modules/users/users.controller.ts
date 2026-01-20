import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    NotFoundException,
    HttpCode,
    HttpStatus
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';

@ApiTags('v1/users')
@Controller({ path: 'users', version: '1' })
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new user' })
    @ApiResponse({ status: 201, description: 'User created successfully' })
    @ApiResponse({ status: 400, description: 'Bad request' })
    async createUser(@Body() createUserDto: CreateUserDto) {
        return this.usersService.createUser(createUserDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all users' })
    @ApiResponse({ status: 200, description: 'Return all users' })
    async findAll() {
        return this.usersService.findAll();
    }

    @Get(':uid')
    @ApiOperation({ summary: 'Get user by UID' })
    @ApiParam({ name: 'uid', description: 'User unique identifier' })
    @ApiResponse({ status: 200, description: 'Return user' })
    @ApiResponse({ status: 404, description: 'User not found' })
    async findOne(@Param('uid') uid: string) {
        const user = await this.usersService.findOne(uid);
        if (!user) {
            throw new NotFoundException(`User with uid ${uid} not found`);
        }
        return user;
    }

    @Patch(':uid')
    @ApiOperation({ summary: 'Update user by UID' })
    @ApiParam({ name: 'uid', description: 'User unique identifier' })
    @ApiResponse({ status: 200, description: 'User updated successfully' })
    @ApiResponse({ status: 404, description: 'User not found' })
    async updateUser(
        @Param('uid') uid: string,
        @Body() updateUserDto: UpdateUserDto
    ) {
        const user = await this.usersService.updateUser(uid, updateUserDto);
        if (!user) {
            throw new NotFoundException(`User with uid ${uid} not found`);
        }
        return user;
    }

    @Delete(':uid')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Delete user by UID' })
    @ApiParam({ name: 'uid', description: 'User unique identifier' })
    @ApiResponse({ status: 204, description: 'User deleted successfully' })
    @ApiResponse({ status: 404, description: 'User not found' })
    async deleteUser(@Param('uid') uid: string) {
        const result = await this.usersService.deleteUser(uid);
        if (!result) {
            throw new NotFoundException(`User with uid ${uid} not found`);
        }
    }
}