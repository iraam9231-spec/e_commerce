import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type OrderDocument = Order & Document;

@Schema({ timestamps: true })
export class Order {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  buyer: Types.ObjectId;

  @Prop({
    type: [{
      product: { type: Types.ObjectId, ref: 'Product' },
      quantity: { type: Number, min: 1 },
      price: Number,
    }],
    required: true,
  })
  items: { product: Types.ObjectId; quantity: number; price: number }[];

  @Prop({ required: true, min: 0 })
  totalAmount: number;

  @Prop({ enum: ['pending', 'paid', 'shipped', 'delivered', 'cancelled'], default: 'pending' })
  status: string;

  @Prop({
    type: {
      street: String,
      city: String,
      zip: String,
      country: String,
    },
  })
  shippingAddress: { street: string; city: string; zip: string; country: string };

  @Prop({ default: '' })
  paymentId: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
OrderSchema.index({ buyer: 1, createdAt: -1 });
