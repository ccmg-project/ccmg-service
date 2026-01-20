import { DynamicModule, Module, Logger } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseType } from './database.types';

/**
 * Database Module - Provides database abstraction layer
 * Dynamically configures MongoDB or PostgreSQL based on DB_TYPE environment variable
 */
@Module({})
export class DatabaseModule {
    /**
     * Configure database connection based on environment
     */
    static forRoot(): DynamicModule {
        return {
            module: DatabaseModule,
            imports: [
                // Conditionally import MongoDB or PostgreSQL
                {
                    module: class MongoConfigModule { },
                    imports: [ConfigModule],
                    providers: [
                        {
                            provide: 'DATABASE_CONNECTION',
                            useFactory: async (configService: ConfigService) => {
                                const dbType = configService.get<string>('DB_TYPE', DatabaseType.MONGODB);
                                const logger = new Logger('DatabaseModule');

                                if (dbType === DatabaseType.POSTGRES) {
                                    logger.log('🔧 Configuring PostgreSQL database...');
                                    return TypeOrmModule.forRootAsync({
                                        imports: [ConfigModule],
                                        useFactory: (config: ConfigService) => ({
                                            type: 'postgres',
                                            host: config.get<string>('DB_HOST', 'localhost'),
                                            port: config.get<number>('DB_PORT', 5432),
                                            username: config.get<string>('DB_USERNAME', 'postgres'),
                                            password: config.get<string>('DB_PASSWORD', ''),
                                            database: config.get<string>('DB_NAME', 'ccmg_db'),
                                            entities: [__dirname + '/../**/*.postgres.entity{.ts,.js}'],
                                            synchronize: config.get<string>('NODE_ENV') === 'development',
                                            logging: config.get<string>('NODE_ENV') === 'development',
                                        }),
                                        inject: [ConfigService],
                                    });
                                } else {
                                    logger.log('🔧 Configuring MongoDB database...');
                                    return MongooseModule.forRootAsync({
                                        imports: [ConfigModule],
                                        useFactory: (config: ConfigService) => {
                                            const mongoUri = config.get<string>('MONGO_URI', 'mongodb://localhost:27017/ccmg');
                                            return {
                                                uri: mongoUri,
                                                connectionFactory: (connection: any) => {
                                                    const mongoLogger = new Logger('MongooseConnection');
                                                    connection.on('connected', () => {
                                                        mongoLogger.log('✅ MongoDB Database connected successfully!');
                                                        mongoLogger.log(`🔗 URI: ${mongoUri}`);
                                                    });
                                                    connection.on('disconnected', () => {
                                                        mongoLogger.warn('⚠️ MongoDB disconnected!');
                                                    });
                                                    connection.on('error', (error: Error) => {
                                                        mongoLogger.error(`❌ MongoDB connection error: ${error.message}`);
                                                    });
                                                    return connection;
                                                },
                                            };
                                        },
                                        inject: [ConfigService],
                                    });
                                }
                            },
                            inject: [ConfigService],
                        },
                    ],
                    exports: ['DATABASE_CONNECTION'],
                },
            ],
        };
    }

    /**
     * Configure feature-specific database models/entities
     * @param features - Array of model classes or entity configurations
     */
    static forFeature(features: any[]): DynamicModule {
        return {
            module: DatabaseModule,
            imports: [
                // This will be implemented per-module basis
                // Modules will use MongooseModule.forFeature or TypeOrmModule.forFeature
            ],
            exports: [],
        };
    }
}
