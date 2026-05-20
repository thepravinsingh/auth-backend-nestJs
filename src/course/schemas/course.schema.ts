import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema()
export class Course {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    description: string;

    @Prop({ required: true})
    level: string;

    @Prop({ required: true })
    price: number;
}

export const CourseSchema = SchemaFactory.createForClass(Course);
