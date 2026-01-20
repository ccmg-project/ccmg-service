import { Module, Logger } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './modules/users/users.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { CoursesModule } from './modules/courses/courses.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ThrottlerModule } from '@nestjs/throttler';
import { validate } from './config/env.validation';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate,
    }),

    // MongoDB Configuration
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const mongoUri = configService.get<string>('MONGO_URI', 'mongodb://localhost:27017/ccmg');
        return {
          uri: mongoUri,
          connectionFactory: (connection: any) => {
            const logger = new Logger('MongooseConnection');
            connection.on('connected', () => {
              logger.log('✅ MongoDB Database connected successfully!');
              logger.log(`🔗 URI: ${mongoUri}`);
            });
            connection.on('error', (err: Error) => {
              logger.error(`❌ MongoDB connection error: ${err.message}`);
            });
            return connection;
          },
        };
      },
      inject: [ConfigService],
    }),

    // Rate Limiting
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 100,
    }]),

    UsersModule,
    CoursesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }