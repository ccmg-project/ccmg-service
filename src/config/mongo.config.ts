import { Logger } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import * as dotenv from 'dotenv';

dotenv.config();

export const mongoConfig = () => {
  return MongooseModule.forRoot(
    process.env.MONGO_URI ?? 'mongodb://localhost:27017/ccmg',
    {
      connectionFactory: (connection) => {
        const logger = new Logger('MongooseConnection'); // Tạo logger với tên context

        // Lắng nghe sự kiện kết nối thành công
        connection.on('connected', () => {
          logger.log(' MongoDB Database connected successfully!');
          logger.log(` URI: ${process.env.MONGO_URI ?? 'mongodb://localhost:27017/ccmg'}`);
        });

        // Lắng nghe sự kiện ngắt kết nối
        connection.on('disconnected', () => {
          logger.warn(' MongoDB disconnected!');
        });

        // Lắng nghe lỗi kết nối
        connection.on('error', (error: Error) => {
          logger.error(` MongoDB connection error: ${error}`);
        });

        return connection;
      },
      
    }
  );
};
