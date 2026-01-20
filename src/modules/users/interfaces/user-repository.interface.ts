import { IBaseRepository } from '../../../common/interfaces/base-repository.interface';
import { UserEntity } from '../entities/user.entity';

export interface IUserRepository extends IBaseRepository<UserEntity> {
    findByEmail(email: string): Promise<UserEntity | null>;
    findByUid(uid: string): Promise<UserEntity | null>;
}
