/**
 * Database-agnostic Lesson Entity
 * This entity is independent of any specific database implementation
 * Used as the contract between service layer and repository layer
 */
export class LessonEntity {
    id?: string;
    name!: string;
    topicId!: string;
    order!: number;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(partial?: Partial<LessonEntity>) {
        if (partial) {
            Object.assign(this, partial);
        }
    }
}
