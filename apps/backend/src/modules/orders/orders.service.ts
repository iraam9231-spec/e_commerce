import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './schemas/order.schema';
import { Cart, CartDocument } from '../cart/schemas/cart.schema';
import { Product, ProductDocument } from '../products/schemas/product.schema';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(Cart.name) private cartModel: Model<CartDocument>,
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async create(userId: string, shippingAddress: any) {
    const cart = await this.cartModel.findOne({ user: userId }).populate('items.product');
    if (!cart || cart.items.length === 0) throw new Error('Panier vide');

    const items = cart.items.map((item: any) => ({
      product: item.product._id,
      quantity: item.quantity,
      price: item.product.price,
    }));
    const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const order = await this.orderModel.create({ buyer: userId, items, totalAmount, shippingAddress });
    await this.cartModel.findOneAndUpdate({ user: userId }, { items: [] });
    return order;
  }

  async findByUser(userId: string) {
    return this.orderModel.find({ buyer: userId }).sort({ createdAt: -1 }).populate('items.product');
  }

  async findById(id: string) {
    return this.orderModel.findById(id).populate('items.product');
  }
}
