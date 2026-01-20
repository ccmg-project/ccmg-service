/**
 * Database type enumeration
 * Defines supported database types for the application
 */
export enum DatabaseType {
    MONGODB = 'mongodb',
    POSTGRES = 'postgres',
}

/**
 * Database configuration interface
 */
export interface DatabaseConfig {
    type: DatabaseType;
    // MongoDB specific
    mongoUri?: string;
    // PostgreSQL specific
    host?: string;
    port?: number;
    username?: string;
    password?: string;
    database?: string;
}

/**
 * Type guard to check if database type is MongoDB
 */
export function isMongoDatabase(type: string): type is DatabaseType.MONGODB {
    return type === DatabaseType.MONGODB;
}

/**
 * Type guard to check if database type is PostgreSQL
 */
export function isPostgresDatabase(type: string): type is DatabaseType.POSTGRES {
    return type === DatabaseType.POSTGRES;
}
