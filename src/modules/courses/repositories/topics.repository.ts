import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Topic, TopicDocument } from '../schemas/topic.schema';
import { ITopicRepository } from '../interfaces/topic-repository.interface';
import { TopicEntity } from '../entities/topic.entity';

@Injectable()
export class TopicsRepository implements ITopicRepository {
  constructor(
    @InjectModel(Topic.name) private readonly topicModel: Model<TopicDocument>,
  ) { }

  async create(data: Partial<TopicEntity>): Promise<TopicEntity> {
    // Convert courseId string to ObjectId for proper storage
    const dataToSave = {
      ...data,
      courseId: data.courseId ? new Types.ObjectId(data.courseId) : undefined,
    };
    const created = new this.topicModel(dataToSave);
    const saved = await created.save();
    return this.toEntity(saved);
  }

  async findAll(): Promise<TopicEntity[]> {
    const topics = await this.topicModel.find().exec();
    return topics.map(topic => this.toEntity(topic));
  }

  async findById(id: string): Promise<TopicEntity | null> {
    const topic = await this.topicModel.findById(id).exec();
    return topic ? this.toEntity(topic) : null;
  }

  async findOne(filter: any): Promise<TopicEntity | null> {
    const topic = await this.topicModel.findOne(filter).exec();
    return topic ? this.toEntity(topic) : null;
  }

  async update(id: string, data: Partial<TopicEntity>): Promise<TopicEntity | null> {
    const topic = await this.topicModel
      .findByIdAndUpdate(id, data, { new: true })
      .exec();
    return topic ? this.toEntity(topic) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.topicModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  async findByCourseId(courseId: string): Promise<TopicEntity[]> {
    const topics = await this.topicModel
      .find({ courseId: new Types.ObjectId(courseId) })
      .sort({ createdAt: 1 })
      .exec();
    return topics.map(topic => this.toEntity(topic));
  }

  /**
   * Convert MongoDB document to TopicEntity
   */
  private toEntity(doc: TopicDocument): TopicEntity {
    return new TopicEntity({
      id: doc._id?.toString(),
      name: doc.name,
      courseId: doc.courseId?.toString(),
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }
}
