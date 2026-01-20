import { IBaseRepository } from '../../../common/interfaces/base-repository.interface';
import { CourseEntity } from '../entities/course.entity';

export interface ICourseRepository extends IBaseRepository<CourseEntity> {
    findCoursesWithExams(): Promise<CourseEntity[]>;
}
