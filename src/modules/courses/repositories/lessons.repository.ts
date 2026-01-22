import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Lesson, LessonDocument } from '../schemas/lesson.schema';
import { ILessonRepository } from '../interfaces/lesson-repository.interface';
import { LessonEntity } from '../entities/lesson.entity';

@Injectable()
export class LessonsRepository implements ILessonRepository {
  constructor(
    @InjectModel(Lesson.name) private readonly lessonModel: Model<LessonDocument>,
  ) { }

  async create(data: Partial<LessonEntity>): Promise<LessonEntity> {
    // Convert topicId string to ObjectId for proper storage
    const dataToSave = {
      ...data,
      topicId: data.topicId ? new Types.ObjectId(data.topicId) : undefined,
    };
    const created = new this.lessonModel(dataToSave);
    const saved = await created.save();
    return this.toEntity(saved);
  }

  async findAll(): Promise<LessonEntity[]> {
    const lessons = await this.lessonModel.find().exec();
    return lessons.map(lesson => this.toEntity(lesson));
  }

  async findById(id: string): Promise<LessonEntity | null> {
    const lesson = await this.lessonModel.findById(id).exec();
    return lesson ? this.toEntity(lesson) : null;
  }

  async findOne(filter: any): Promise<LessonEntity | null> {
    const lesson = await this.lessonModel.findOne(filter).exec();
    return lesson ? this.toEntity(lesson) : null;
  }

  async update(id: string, data: Partial<LessonEntity>): Promise<LessonEntity | null> {
    const lesson = await this.lessonModel
      .findByIdAndUpdate(id, data, { new: true })
      .exec();
    return lesson ? this.toEntity(lesson) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.lessonModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  async findByTopicId(topicId: string): Promise<LessonEntity[]> {
    const lessons = await this.lessonModel
      .find({ topicId: new Types.ObjectId(topicId) })
      .sort({ order: 1 })
      .exec();
    return lessons.map(lesson => this.toEntity(lesson));
  }

  /**
   * Convert MongoDB document to LessonEntity
   */
  private toEntity(doc: LessonDocument): LessonEntity {
    return new LessonEntity({
      id: doc._id?.toString(),
      name: doc.name,
      topicId: doc.topicId?.toString(),
      order: doc.order,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }
}
