import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Cart, CartDocument } from './schemas/cart.schema';

@Injectable()
export class CartService {
  constructor(@InjectModel(Cart.name) private cartModel: Model<CartDocument>) {}

  async getCart(userId: string) {
    let cart = await this.cartModel.findOne({ user: userId }).populate('items.product');
    if (!cart) cart = await this.cartModel.create({ user: userId, items: [] });
    return cart;
  }

  async addItem(userId: string, productId: string, quantity = 1) {
    let cart = await this.cartModel.findOne({ user: userId });
    if (!cart) cart = await this.cartModel.create({ user: userId, items: [] });

    const existingItem = cart.items.find((i) => i.product.toString() === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ product: productId as any, quantity });
    }
    await cart.save();
    return this.getCart(userId);
  }

  async removeItem(userId: string, productId: string) {
    await this.cartModel.findOneAndUpdate(
      { user: userId },
      { $pull: { items: { product: productId } } },
    );
    return this.getCart(userId);
  }

  async clearCart(userId: string) {
    await this.cartModel.findOneAndUpdate({ user: userId }, { items: [] });
    return { message: 'Panier vidé' };
  }
}
