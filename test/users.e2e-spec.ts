import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { CreateUserDto } from '../src/modules/users/dtos/create-user.dto';
import { User } from '../src/modules/users/schemas/user.schema';
import { v4 as uuidv4 } from 'uuid';

describe('Users Controller (e2e)', () => {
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

  let userUid: string;

  describe('/users (POST)', () => {
    it('should create a new user', () => {
      const uid = uuidv4();
      const createUserDto: CreateUserDto = {
        uid: uid,
        username: 'testuser',
        email: 'testuser@example.com',
      };
      
      userUid = uid; // Save for later tests

      return request(app.getHttpServer())
        .post('/users')
        .send(createUserDto)
        .expect(201)
        .then((res) => {
          expect(res.body).toEqual(
            expect.objectContaining({
              uid: uid,
              username: 'testuser',
              email: 'testuser@example.com',
            }),
          );
        });
    });
  });

  describe('/users (GET)', () => {
    it('should return an array of users', async () => {
        return request(app.getHttpServer())
            .get('/users')
            .expect(200)
            .then((res) => {
                expect(Array.isArray(res.body)).toBe(true);
                expect(res.body.length).toBeGreaterThan(0);
                expect(res.body.some((user: User) => user.uid === userUid)).toBe(true);
            });
    });
  });

  describe('/users/:uid (GET)', () => {
    it('should return a single user by their uid', () => {
      return request(app.getHttpServer())
        .get(`/users/${userUid}`)
        .expect(200)
        .then((res) => {
            expect(res.body).toEqual(expect.objectContaining({
                uid: userUid,
                username: 'testuser'
            }));
        });
    });

    it('should return 404 for a non-existent user uid', () => {
        const nonExistentUid = uuidv4();
        return request(app.getHttpServer())
          .get(`/users/${nonExistentUid}`)
          .expect(404);
    });
  });

  describe('/users/:uid (PATCH)', () => {
    it('should update a user', () => {
      const updateUserDto = { nickname: 'The Tester' };
      return request(app.getHttpServer())
        .patch(`/users/${userUid}`)
        .send(updateUserDto)
        .expect(200)
        .then(res => {
          expect(res.body).toEqual(expect.objectContaining({
            uid: userUid,
            nickname: 'The Tester'
          }));
        });
    });
  });

  describe('/users/:uid (DELETE)', () => {
    it('should delete a user', async () => {
      await request(app.getHttpServer())
        .delete(`/users/${userUid}`)
        .expect(204);
      
      // Verify the user is gone
      return request(app.getHttpServer())
        .get(`/users/${userUid}`)
        .expect(404);
    });
  });

});
