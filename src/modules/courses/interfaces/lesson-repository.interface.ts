import { IBaseRepository } from '../../../common/interfaces/base-repository.interface';
import { LessonEntity } from '../entities/lesson.entity';

export interface ILessonRepository extends IBaseRepository<LessonEntity> {
    findByTopicId(topicId: string): Promise<LessonEntity[]>;
}
