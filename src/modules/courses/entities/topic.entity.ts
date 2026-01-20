/**
 * Database-agnostic Topic Entity
 * This entity is independent of any specific database implementation
 * Used as the contract between service layer and repository layer
 */
export class TopicEntity {
    id?: string;
    name!: string;
    courseId!: string;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(partial?: Partial<TopicEntity>) {
        if (partial) {
            Object.assign(this, partial);
        }
    }
}
