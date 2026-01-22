import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  NotFoundException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dtos/create-course.dto';
import { UpdateCourseDto } from './dtos/update-course.dto';
import { CreateTopicDto } from './dtos/create-topic.dto';
import { UpdateTopicDto } from './dtos/update-topic.dto';
import { CreateLessonDto } from './dtos/create-lesson.dto';
import { UpdateLessonDto } from './dtos/update-lesson.dto';

@ApiTags('v1/courses')
@Controller({ path: 'courses', version: '1' })
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  // ==================================================================
  // 1. MODULE COURSES
  // ==================================================================

  @Post()
  @ApiOperation({ summary: 'Create a new course' })
  @ApiBody({ type: CreateCourseDto })
  @ApiResponse({
    status: 201,
    description: 'The course has been successfully created.',
  })
  async createCourse(@Body() createCourseDto: CreateCourseDto) {
    return this.coursesService.createCourse(createCourseDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all courses' })
  @ApiResponse({ status: 200, description: 'Return all courses' })
  async findAllCourses() {
    return this.coursesService.findAll();
  }

  @Get('with-exams')
  @ApiOperation({ summary: 'Get courses that have exams' })
  @ApiResponse({ status: 200, description: 'Return courses with exams' })
  async getCoursesWithExams() {
    return this.coursesService.getCoursesWithExams();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get course by ID' })
  @ApiParam({ name: 'id', description: 'Course ID' })
  @ApiResponse({ status: 200, description: 'Return course' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async getCourseById(@Param('id') id: string) {
    const course = await this.coursesService.findOne(id);
    if (!course) throw new NotFoundException('Course not found');
    return course;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a course' })
  @ApiParam({ name: 'id', description: 'Course ID' })
  @ApiBody({ type: UpdateCourseDto })
  @ApiResponse({
    status: 200,
    description: 'The course has been successfully updated.',
  })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async updateCourse(
    @Param('id') id: string,
    @Body() updateCourseDto: UpdateCourseDto,
  ) {
    return this.coursesService.updateCourse(id, updateCourseDto);
  }

  // ==================================================================
  // 2. MODULE TOPICS (Nested under Courses)
  // ==================================================================

  @Post('topics')
  @ApiOperation({ summary: 'Create a new topic' })
  @ApiBody({ type: CreateTopicDto })
  @ApiResponse({
    status: 201,
    description: 'The topic has been successfully created.',
  })
  async createTopic(@Body() createTopicDto: CreateTopicDto) {
    return this.coursesService.createTopic(createTopicDto);
  }

  @Get('by-course/:courseId/topics')
  @ApiOperation({ summary: 'Get all topics for a course' })
  @ApiParam({ name: 'courseId', description: 'Course ID' })
  @ApiResponse({
    status: 200,
    description: 'Return all topics for the course',
  })
  async getTopics(@Param('courseId') courseId: string) {
    return this.coursesService.getTopicsByCourse(courseId);
  }

  @Get('topics/:topicId')
  @ApiOperation({ summary: 'Get topic by ID' })
  @ApiParam({ name: 'topicId', description: 'Topic ID' })
  @ApiResponse({ status: 200, description: 'Return topic' })
  @ApiResponse({ status: 404, description: 'Topic not found' })
  async getTopicById(@Param('topicId') topicId: string) {
    const topic = await this.coursesService.getTopicById(topicId);
    if (!topic) throw new NotFoundException('Topic not found');
    return topic;
  }

  @Patch('topics/:topicId')
  @ApiOperation({ summary: 'Update a topic' })
  @ApiParam({ name: 'topicId', description: 'Topic ID' })
  @ApiBody({ type: UpdateTopicDto })
  @ApiResponse({
    status: 200,
    description: 'The topic has been successfully updated.',
  })
  @ApiResponse({ status: 404, description: 'Topic not found' })
  async updateTopic(
    @Param('topicId') topicId: string,
    @Body() updateTopicDto: UpdateTopicDto,
  ) {
    return this.coursesService.updateTopic(topicId, updateTopicDto);
  }

  // ==================================================================
  // 3. MODULE LESSONS (Nested under Topics)
  // ==================================================================

  @Post('lessons')
  @ApiOperation({ summary: 'Create a new lesson' })
  @ApiBody({ type: CreateLessonDto })
  @ApiResponse({
    status: 201,
    description: 'The lesson has been successfully created.',
  })
  async createLesson(@Body() createLessonDto: CreateLessonDto) {
    return this.coursesService.createLesson(createLessonDto);
  }

  @Get('topics/:topicId/all-lessons')
  @ApiOperation({ summary: 'Get all lessons for a topic' })
  @ApiParam({ name: 'topicId', description: 'Topic ID' })
  @ApiResponse({
    status: 200,
    description: 'Return all lessons for the topic',
  })
  async getLessons(@Param('topicId') topicId: string) {
    return this.coursesService.getLessonsByTopic(topicId);
  }

  @Get('lessons/:lessonId')
  @ApiOperation({ summary: 'Get lesson by ID' })
  @ApiParam({ name: 'lessonId', description: 'Lesson ID' })
  @ApiResponse({ status: 200, description: 'Return lesson' })
  @ApiResponse({ status: 404, description: 'Lesson not found' })
  async getLessonById(@Param('lessonId') lessonId: string) {
    const lesson = await this.coursesService.getLessonById(lessonId);
    if (!lesson) throw new NotFoundException('Lesson not found');
    return lesson;
  }

  @Patch('lessons/:lessonId')
  @ApiOperation({ summary: 'Update a lesson' })
  @ApiParam({ name: 'lessonId', description: 'Lesson ID' })
  @ApiBody({ type: UpdateLessonDto })
  @ApiResponse({
    status: 200,
    description: 'The lesson has been successfully updated.',
  })
  @ApiResponse({ status: 404, description: 'Lesson not found' })
  async updateLesson(
    @Param('lessonId') lessonId: string,
    @Body() updateLessonDto: UpdateLessonDto,
  ) {
    return this.coursesService.updateLesson(lessonId, updateLessonDto);
  }
}
