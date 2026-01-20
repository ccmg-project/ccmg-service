import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Course, CourseDocument } from '../schemas/course.schema';
import { ICourseRepository } from '../interfaces/course-repository.interface';
import { CourseEntity } from '../entities/course.entity';

@Injectable()
export class CoursesRepository implements ICourseRepository {
  constructor(
    @InjectModel(Course.name) private readonly courseModel: Model<CourseDocument>,
  ) { }

  async create(data: Partial<CourseEntity>): Promise<CourseEntity> {
    const created = new this.courseModel(data);
    const saved = await created.save();
    return this.toEntity(saved);
  }

  async findAll(): Promise<CourseEntity[]> {
    const courses = await this.courseModel.find().exec();
    return courses.map(course => this.toEntity(course));
  }

  async findById(id: string): Promise<CourseEntity | null> {
    const course = await this.courseModel.findById(id).exec();
    return course ? this.toEntity(course) : null;
  }

  async findOne(filter: any): Promise<CourseEntity | null> {
    const course = await this.courseModel.findOne(filter).exec();
    return course ? this.toEntity(course) : null;
  }

  async update(id: string, data: Partial<CourseEntity>): Promise<CourseEntity | null> {
    const course = await this.courseModel
      .findByIdAndUpdate(id, data, { new: true })
      .exec();
    return course ? this.toEntity(course) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.courseModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  async findCoursesWithExams(): Promise<CourseEntity[]> {
    const courses = await this.courseModel.aggregate([
      {
        $lookup: {
          from: 'exams',
          localField: '_id',
          foreignField: 'courseId',
          as: 'examsList'
        }
      },
      {
        $match: {
          examsList: { $ne: [] }
        }
      },
      {
        $project: {
          examsList: 0
        }
      }
    ]).exec();
    return courses.map(course => this.toEntity(course));
  }

  /**
   * Convert MongoDB document to CourseEntity
   */
  private toEntity(doc: CourseDocument | any): CourseEntity {
    return new CourseEntity({
      id: doc._id?.toString(),
      name: doc.name,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }
}
