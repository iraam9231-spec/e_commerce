import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PinDocument = Pin & Document;

@Schema({ timestamps: true })
export class Pin {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  author: Types.ObjectId;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ default: '' })
  description: string;

  @Prop({ enum: ['image', 'video'], required: true })
  mediaType: string;

  @Prop({ required: true })
  mediaUrl: string;

  @Prop({ default: '' })
  thumbnailUrl: string;

  @Prop()
  width: number;

  @Prop()
  height: number;

  @Prop({ type: Types.ObjectId, ref: 'Board' })
  board: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Category' })
  category: Types.ObjectId;

  @Prop({ type: [String], default: [], index: true })
  tags: string[];

  @Prop({ type: Types.ObjectId, ref: 'Product' })
  product: Types.ObjectId;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'User' }], default: [] })
  likes: Types.ObjectId[];

  @Prop({ default: 0 })
  likesCount: number;

  @Prop({ default: 0 })
  commentsCount: number;

  @Prop({ default: 0 })
  saves: number;

  @Prop({ default: true })
  isPublished: boolean;
}

export const PinSchema = SchemaFactory.createForClass(Pin);

// Text index for search
PinSchema.index({ title: 'text', description: 'text', tags: 'text' });
PinSchema.index({ category: 1 });
PinSchema.index({ author: 1 });
PinSchema.index({ createdAt: -1 });
