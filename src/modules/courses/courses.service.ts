import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import type { ICourseRepository } from './interfaces/course-repository.interface';
import type { ITopicRepository } from './interfaces/topic-repository.interface';
import type { ILessonRepository } from './interfaces/lesson-repository.interface';
import {
  COURSE_REPOSITORY,
  TOPIC_REPOSITORY,
  LESSON_REPOSITORY,
} from '../../common/constants/injection-tokens';
import { CreateCourseDto } from './dtos/create-course.dto';
import { UpdateCourseDto } from './dtos/update-course.dto';
import { CreateTopicDto } from './dtos/create-topic.dto';
import { UpdateTopicDto } from './dtos/update-topic.dto';
import { CreateLessonDto } from './dtos/create-lesson.dto';
import { UpdateLessonDto } from './dtos/update-lesson.dto';

@Injectable()
export class CoursesService {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly coursesRepo: ICourseRepository,
    @Inject(TOPIC_REPOSITORY)
    private readonly topicsRepo: ITopicRepository,
    @Inject(LESSON_REPOSITORY)
    private readonly lessonsRepo: ILessonRepository,
  ) { }

  // --- COURSE ---
  async createCourse(createCourseDto: CreateCourseDto) {
    return this.coursesRepo.create(createCourseDto);
  }

  async findAll() {
    return this.coursesRepo.findAll();
  }

  async findOne(id: string) {
    const course = await this.coursesRepo.findById(id);
    if (!course) throw new NotFoundException('Course not found');
    return course;
  }

  async updateCourse(id: string, updateCourseDto: UpdateCourseDto) {
    const course = await this.coursesRepo.update(id, updateCourseDto);
    if (!course) throw new NotFoundException('Course not found');
    return course;
  }

  async getCoursesWithExams() {
    return this.coursesRepo.findCoursesWithExams();
  }

  // --- TOPIC ---
  async createTopic(createTopicDto: CreateTopicDto) {
    return this.topicsRepo.create(createTopicDto);
  }

  async getTopicsByCourse(courseId: string) {
    return this.topicsRepo.findByCourseId(courseId);
  }

  async getTopicById(topicId: string) {
    return this.topicsRepo.findById(topicId);
  }

  async updateTopic(id: string, updateTopicDto: UpdateTopicDto) {
    const topic = await this.topicsRepo.update(id, updateTopicDto);
    if (!topic) throw new NotFoundException('Topic not found');
    return topic;
  }

  // --- LESSON ---
  async createLesson(createLessonDto: CreateLessonDto) {
    return this.lessonsRepo.create(createLessonDto);
  }

  async getLessonsByTopic(topicId: string) {
    return this.lessonsRepo.findByTopicId(topicId);
  }

  async getLessonById(lessonId: string) {
    return this.lessonsRepo.findById(lessonId);
  }

  async updateLesson(id: string, updateLessonDto: UpdateLessonDto) {
    const lesson = await this.lessonsRepo.update(id, updateLessonDto);
    if (!lesson) throw new NotFoundException('Lesson not found');
    return lesson;
  }
}
