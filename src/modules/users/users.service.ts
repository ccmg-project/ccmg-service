import { Injectable, Inject, NotFoundException, ConflictException } from '@nestjs/common';
import type { IUserRepository } from './interfaces/user-repository.interface';
import { USER_REPOSITORY } from '../../common/constants/injection-tokens';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';


@Injectable()
export class UsersService {
    constructor(
        @Inject(USER_REPOSITORY)
        private readonly userRepository: IUserRepository,
    ) { }

    async createUser(createUserDto: CreateUserDto) {
        const { uid, email } = createUserDto;
        const existingUser = await this.userRepository.findOne({ $or: [{ uid }, { email }] });

        if (existingUser) {
            if (existingUser.uid === uid) {
                throw new ConflictException(`User with UID '${uid}' already exists.`);
            }
            if (existingUser.email === email) {
                throw new ConflictException(`User with email '${email}' already exists.`);
            }
        }

        const userData = {
            ...createUserDto,
            bod: createUserDto.bod ? new Date(createUserDto.bod) : undefined,
        };
        return this.userRepository.create(userData);
    }

    async findAll() {
        return this.userRepository.findAll();
    }

    async findOne(uid: string) {
        return this.userRepository.findByUid(uid);
    }

    async updateUser(uid: string, updateUserDto: UpdateUserDto) {
        const user = await this.userRepository.findByUid(uid);
        if (!user) {
            return null;
        }

        const updateData: any = { ...updateUserDto };
        if (updateUserDto.bod) {
            updateData.bod = new Date(updateUserDto.bod);
        }

        return this.userRepository.update(user.id!, updateData);
    }

    async deleteUser(uid: string) {
        const user = await this.userRepository.findByUid(uid);
        if (!user) {
            return false;
        }
        return this.userRepository.delete(user.id!);
    }
}
