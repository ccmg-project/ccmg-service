/**
 * Database-agnostic User Entity
 * This entity is independent of any specific database implementation
 * Used as the contract between service layer and repository layer
 */
export class UserEntity {
    id?: string;
    uid!: string;
    username!: string;
    email!: string;
    bod?: Date;
    gender?: string;
    nickname?: string;
    avatarUrl?: string;
    occupation?: string;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(partial?: Partial<UserEntity>) {
        if (partial) {
            Object.assign(this, partial);
        }
    }
}
