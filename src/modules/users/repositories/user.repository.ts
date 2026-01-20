import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../schemas/user.schema';
import { IUserRepository } from '../interfaces/user-repository.interface';
import { UserEntity } from '../entities/user.entity';

@Injectable()
export class UserRepository implements IUserRepository {
    constructor(
        @InjectModel(User.name) private userModel: Model<UserDocument>,
    ) { }

    async create(data: Partial<UserEntity>): Promise<UserEntity> {
        const created = new this.userModel(data);
        const saved = await created.save();
        return this.toEntity(saved);
    }

    async findAll(): Promise<UserEntity[]> {
        const users = await this.userModel.find().exec();
        return users.map(user => this.toEntity(user));
    }

    async findById(id: string): Promise<UserEntity | null> {
        const user = await this.userModel.findById(id).exec();
        return user ? this.toEntity(user) : null;
    }

    async findOne(filter: any): Promise<UserEntity | null> {
        const user = await this.userModel.findOne(filter).exec();
        return user ? this.toEntity(user) : null;
    }

    async findByUid(uid: string): Promise<UserEntity | null> {
        const user = await this.userModel.findOne({ uid }).exec();
        return user ? this.toEntity(user) : null;
    }

    async findByEmail(email: string): Promise<UserEntity | null> {
        const user = await this.userModel.findOne({ email }).exec();
        return user ? this.toEntity(user) : null;
    }

    async update(id: string, data: Partial<UserEntity>): Promise<UserEntity | null> {
        const user = await this.userModel
            .findByIdAndUpdate(id, data, { new: true })
            .exec();
        return user ? this.toEntity(user) : null;
    }

    async delete(id: string): Promise<boolean> {
        const result = await this.userModel.findByIdAndDelete(id).exec();
        return !!result;
    }

    /**
     * Convert MongoDB document to UserEntity
     */
    private toEntity(doc: UserDocument): UserEntity {
        return new UserEntity({
            id: doc._id?.toString(),
            uid: doc.uid,
            username: doc.username,
            email: doc.email,
            bod: doc.bod,
            gender: doc.gender,
            nickname: doc.nickname,
            avatarUrl: doc.avatarUrl,
            occupation: doc.occupation,
            createdAt: doc.createdAt,
            updatedAt: doc.updatedAt,
        });
    }
}
