import { IBaseRepository } from '../../../common/interfaces/base-repository.interface';
import { TopicEntity } from '../entities/topic.entity';

export interface ITopicRepository extends IBaseRepository<TopicEntity> {
    findByCourseId(courseId: string): Promise<TopicEntity[]>;
}
