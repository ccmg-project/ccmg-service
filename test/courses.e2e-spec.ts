import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { CreateCourseDto } from '../src/modules/courses/dtos/create-course.dto';
import { Course } from '../src/modules/courses/schemas/course.schema';

describe('Courses Controller (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('/courses (POST)', () => {
    it('should create a new course', () => {
      const createCourseDto: CreateCourseDto = { name: 'Test Course' };
      return request(app.getHttpServer())
        .post('/courses')
        .send(createCourseDto)
        .expect(201)
        .then((res) => {
          expect(res.body).toEqual(
            expect.objectContaining({
              name: 'Test Course',
            }),
          );
        });
    });
  });

  describe('/courses (GET)', () => {
    it('should return an array of courses', async () => {
      // First, create a course to ensure the GET endpoint has data to retrieve
      const createCourseDto: CreateCourseDto = { name: 'Another Test Course' };
      await request(app.getHttpServer()).post('/courses').send(createCourseDto).expect(201);

      return request(app.getHttpServer())
        .get('/courses')
        .expect(200)
        .then((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeGreaterThan(0);
          expect(res.body.some((course: Course) => course.name === 'Another Test Course')).toBe(true);
        });
    });
  });
  
  describe('/courses/:id (GET)', () => {
    it('should return a single course by its id', async () => {
      // Create a course
      const createCourseDto: CreateCourseDto = { name: 'Course for ID Test' };
      const postRes = await request(app.getHttpServer())
        .post('/courses')
        .send(createCourseDto)
        .expect(201);
        
      const courseId = postRes.body.id; // Assuming MongoDB returns id

      // Get the course by ID
      return request(app.getHttpServer())
        .get(`/courses/${courseId}`)
        .expect(200)
        .then((res) => {
            expect(res.body).toEqual(expect.objectContaining({
                id: courseId,
                name: 'Course for ID Test'
            }));
        });
    });

    it('should return 404 for a non-existent course id', () => {
        const nonExistentId = '605c72a7d4a8c5e6f8b3d8e2'; // Example of a valid ObjectId format
        return request(app.getHttpServer())
          .get(`/courses/${nonExistentId}`)
          .expect(404);
    });
  });

  describe('/courses/:id (PATCH)', () => {
    it('should update a course', async () => {
      // Create a course
      const createDto: CreateCourseDto = { name: 'Course to Update' };
      const postRes = await request(app.getHttpServer())
        .post('/courses')
        .send(createDto)
        .expect(201);
      
      const courseId = postRes.body.id;
      const updateDto = { name: 'Updated Course Name' };

      return request(app.getHttpServer())
        .patch(`/courses/${courseId}`)
        .send(updateDto)
        .expect(200)
        .then(res => {
          expect(res.body).toEqual(expect.objectContaining({
            id: courseId,
            name: 'Updated Course Name'
          }));
        });
    });
  });

  // ==================================================================
  // Topics
  // ==================================================================
  describe('/courses/topics (POST)', () => {
    it('should create a new topic for a given course', async () => {
      // 1. Create a course first
      const createCourseDto: CreateCourseDto = { name: 'Course for Topic' };
      const courseRes = await request(app.getHttpServer())
        .post('/courses')
        .send(createCourseDto)
        .expect(201);
      const courseId = courseRes.body.id;

      // 2. Create a topic associated with the course
      const createTopicDto = { name: 'New Topic', courseId: courseId };
      return request(app.getHttpServer())
        .post('/courses/topics')
        .send(createTopicDto)
        .expect(201)
        .then(res => {
          expect(res.body).toEqual(expect.objectContaining({
            name: 'New Topic',
            courseId: courseId
          }));
        });
    });
  });

  describe('/courses/:courseId/topics (GET)', () => {
    it('should get all topics for a given course', async () => {
       // 1. Create a course
       const createCourseDto: CreateCourseDto = { name: 'Course with Topics' };
       const courseRes = await request(app.getHttpServer())
         .post('/courses')
         .send(createCourseDto)
         .expect(201);
       console.log('Cấu trúc trả về:', courseRes.body);
       const courseId = courseRes.body.id;
 
       // 2. Create a topic for that course
       const createTopicDto = { name: 'Topic 1 for Course', courseId: courseId };
       await request(app.getHttpServer())
         .post('/courses/topics')
         .send(createTopicDto)
         .expect(201);

      // 3. Get topics for the course
      return request(app.getHttpServer())
        .get(`/courses/by-course/${courseId}/topics`)
        .expect(200)
        .then(res => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeGreaterThan(0);
          expect(res.body[0]).toEqual(expect.objectContaining({
            name: 'Topic 1 for Course',
            courseId: courseId,
          }))
        });
    });
  });

  describe('/courses/topics/:topicId (GET)', () => {
    it('should get a topic by its ID', async () => {
        const courseRes = await request(app.getHttpServer()).post('/courses').send({ name: 'Course for Topic ID' }).expect(201);
        const courseId = courseRes.body.id;
        const topicRes = await request(app.getHttpServer()).post('/courses/topics').send({ name: 'Topic for ID', courseId: courseId }).expect(201);
        const topicId = topicRes.body.id;

        return request(app.getHttpServer())
            .get(`/courses/topics/${topicId}`)
            .expect(200)
            .then(res => {
                expect(res.body).toEqual(expect.objectContaining({ id: topicId, name: 'Topic for ID' }));
            });
    });
  });

  describe('/courses/topics/:topicId (PATCH)', () => {
    it('should update a topic', async () => {
        const courseRes = await request(app.getHttpServer()).post('/courses').send({ name: 'Course for Topic Patch' }).expect(201);
        const courseId = courseRes.body.id;
        const topicRes = await request(app.getHttpServer()).post('/courses/topics').send({ name: 'Topic to Patch', courseId: courseId }).expect(201);
        const topicId = topicRes.body.id;

        const updateTopicDto = { name: 'Updated Topic Name' };

        return request(app.getHttpServer())
            .patch(`/courses/topics/${topicId}`)
            .send(updateTopicDto)
            .expect(200)
            .then(res => {
                expect(res.body).toEqual(expect.objectContaining({ name: 'Updated Topic Name' }));
            });
    });
  });

  // ==================================================================
  // Lessons
  // ==================================================================
  describe('/courses/lessons (POST)', () => {
    it('should create a new lesson for a given topic', async () => {
        const courseRes = await request(app.getHttpServer()).post('/courses').send({ name: 'Course for Lesson' }).expect(201);
        const courseId = courseRes.body.id;
        const topicRes = await request(app.getHttpServer()).post('/courses/topics').send({ name: 'Topic for Lesson', courseId: courseId }).expect(201);
        const topicId = topicRes.body.id;

        const createLessonDto = { name: 'New Lesson', topicId: topicId, order: 1 };

        return request(app.getHttpServer())
            .post('/courses/lessons')
            .send(createLessonDto)
            .expect(201)
            .then(res => {
                expect(res.body).toEqual(expect.objectContaining({ name: 'New Lesson', topicId: topicId }));
            });
    });
  });

  describe('/courses/topics/:topicId/lessons (GET)', () => {
    it('should get all lessons for a topic', async () => {
        const courseRes = await request(app.getHttpServer()).post('/courses').send({ name: 'Course for Lessons Get' }).expect(201);
        const courseId = courseRes.body.id;
        const topicRes = await request(app.getHttpServer()).post('/courses/topics').send({ name: 'Topic for Lessons Get', courseId: courseId }).expect(201);
        const topicId = topicRes.body.id;
        await request(app.getHttpServer()).post('/courses/lessons').send({ name: 'Lesson 1', topicId: topicId, order: 1 }).expect(201);

        return request(app.getHttpServer())
            .get(`/courses/topics/${topicId}/all-lessons`)
            .expect(200)
            .then(res => {
                expect(Array.isArray(res.body)).toBe(true);
                expect(res.body.length).toBeGreaterThan(0);
                expect(res.body[0]).toEqual(expect.objectContaining({ name: 'Lesson 1' }));
            });
    });
  });

  describe('/courses/lessons/:lessonId (GET)', () => {
    it('should get a lesson by its id', async () => {
        const courseRes = await request(app.getHttpServer()).post('/courses').send({ name: 'Course for Lesson ID' }).expect(201);
        const courseId = courseRes.body.id;
        const topicRes = await request(app.getHttpServer()).post('/courses/topics').send({ name: 'Topic for Lesson ID', courseId: courseId }).expect(201);
        const topicId = topicRes.body.id;
        const lessonRes = await request(app.getHttpServer()).post('/courses/lessons').send({ name: 'Lesson for ID', topicId: topicId, order: 1 }).expect(201);
        const lessonId = lessonRes.body.id;

        return request(app.getHttpServer())
            .get(`/courses/lessons/${lessonId}`)
            .expect(200)
            .then(res => {
                expect(res.body).toEqual(expect.objectContaining({ id: lessonId, name: 'Lesson for ID' }));
            });
    });
  });
    describe('/courses/lessons/:lessonId (PATCH)', () => {
        it('should update a lesson', async () => {
            const courseRes = await request(app.getHttpServer()).post('/courses').send({ name: 'Course for Lesson Patch' }).expect(201);
            const courseId = courseRes.body.id;
            const topicRes = await request(app.getHttpServer()).post('/courses/topics').send({ name: 'Topic for Lesson Patch', courseId: courseId }).expect(201);
            const topicId = topicRes.body.id;
            const lessonRes = await request(app.getHttpServer()).post('/courses/lessons').send({ name: 'Lesson to Patch', topicId: topicId, order: 1 }).expect(201);
            const lessonId = lessonRes.body.id;

            const updateLessonDto = { name: 'Updated Lesson Name' };

            return request(app.getHttpServer())
                .patch(`/courses/lessons/${lessonId}`)
                .send(updateLessonDto)
                .expect(200)
                .then(res => {
                    expect(res.body).toEqual(expect.objectContaining({ name: 'Updated Lesson Name' }));
                });
        });
    });

});
