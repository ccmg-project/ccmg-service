import { Type } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DatabaseType } from './database.types';

/**
 * Factory function to create repository providers based on database type
 * This allows switching repository implementations via configuration
 * 
 * @param token - Injection token for the repository
 * @param mongoRepo - MongoDB repository implementation class
 * @param postgresRepo - PostgreSQL repository implementation class
 * @returns Provider configuration object
 */
export function createRepositoryProvider(
    token: string | symbol,
    mongoRepo: Type<any>,
    postgresRepo: Type<any>,
) {
    return {
        provide: token,
        useFactory: (configService: ConfigService) => {
            const dbType = configService.get<string>('DB_TYPE', DatabaseType.MONGODB);

            if (dbType === DatabaseType.POSTGRES) {
                return postgresRepo;
            }

            // Default to MongoDB
            return mongoRepo;
        },
        inject: [ConfigService],
    };
}
