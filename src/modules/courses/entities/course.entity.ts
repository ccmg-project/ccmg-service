/**
 * Database-agnostic Course Entity
 * This entity is independent of any specific database implementation
 * Used as the contract between service layer and repository layer
 */
export class CourseEntity {
    id?: string;
    name!: string;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(partial?: Partial<CourseEntity>) {
        if (partial) {
            Object.assign(this, partial);
        }
    }
}
