import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import {Document, HydratedDocument } from 'mongoose';

@Schema({timestamps: true})

export class Exam {
    @Prop({required: true})
    name!: string;

    @Prop({required: true})
    courseId!: string;

    @Prop({ type: [String], default: [] }) 
    questions!: string[];

    @Prop({ required: true, default: 0 })
    durationMinutes!: number;
}

export const ExamSchema = SchemaFactory.createForClass(Exam);