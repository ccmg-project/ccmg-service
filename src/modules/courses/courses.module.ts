import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CoursesController } from './courses.controller';
import { CoursesService } from './courses.service';

// Import Schemas
import { Course, CourseSchema } from './schemas/course.schema';
import { Topic, TopicSchema } from './schemas/topic.schema';
import { Lesson, LessonSchema } from './schemas/lesson.schema';

// Import Repositories
import { CoursesRepository } from './repositories/courses.repository';
import { TopicsRepository } from './repositories/topics.repository';
import { LessonsRepository } from './repositories/lessons.repository';

// Import Injection Tokens
import {
  COURSE_REPOSITORY,
  TOPIC_REPOSITORY,
  LESSON_REPOSITORY,
} from '../../common/constants/injection-tokens';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Course.name, schema: CourseSchema },
      { name: Topic.name, schema: TopicSchema },
      { name: Lesson.name, schema: LessonSchema },
    ]),
  ],
  controllers: [CoursesController],
  providers: [
    CoursesService,
    {
      provide: COURSE_REPOSITORY,
      useClass: CoursesRepository,
    },
    {
      provide: TOPIC_REPOSITORY,
      useClass: TopicsRepository,
    },
    {
      provide: LESSON_REPOSITORY,
      useClass: LessonsRepository,
    },
  ],
  exports: [CoursesService],
})
export class CoursesModule { }
