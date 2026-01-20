import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument } from 'mongoose';

export type ExamHistoryDocument = HydratedDocument<ExamHistory>;

@Schema({ timestamps: { createdAt: 'submissionTime', updatedAt: false } }) 
export class ExamHistory {
  
  @Prop({ required: true })
  userId!: string; 

  @Prop({ required: true })
  examId!: string; 

  @Prop({ required: true, default: 0 })
  score!: number;

  @Prop({ required: true, default: 0 })
  correctCount!: number;

  @Prop({ required: true, default: 0 })
  totalQuestions!: number;

  @Prop({ required: true })
  timeTakenSeconds!: number;

  @Prop({ type: Map, of: String }) 
  userAnswers!: Map<string, string>;
}

export const ExamHistorySchema = SchemaFactory.createForClass(ExamHistory);