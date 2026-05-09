import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Pin, PinDocument } from '../pins/schemas/pin.schema';
import { Product, ProductDocument } from '../products/schemas/product.schema';
import { User, UserDocument } from '../users/schemas/user.schema';
import { Board, BoardDocument } from '../boards/schemas/board.schema';

@Injectable()
export class SearchService {
  constructor(
    @InjectModel(Pin.name) private pinModel: Model<PinDocument>,
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(Board.name) private boardModel: Model<BoardDocument>,
  ) {}

  async searchAll(query: string, type?: string) {
    if (type === 'pins') return this.searchPins(query);
    if (type === 'products') return this.searchProducts(query);
    if (type === 'users') return this.searchUsers(query);
    if (type === 'boards') return this.searchBoards(query);

    const [pins, products, users, boards] = await Promise.all([
      this.searchPins(query, 6),
      this.searchProducts(query, 6),
      this.searchUsers(query, 6),
      this.searchBoards(query, 6),
    ]);
    return { pins, products, users, boards };
  }

  async searchPins(query: string, limit = 20, category?: string) {
    const filter: any = { $text: { $search: query }, isPublished: true };
    if (category) filter['category'] = category;
    return this.pinModel
      .find(filter, { score: { $meta: 'textScore' } })
      .sort({ score: { $meta: 'textScore' } })
      .limit(limit)
      .populate('author', 'username avatar')
      .populate('category', 'name slug color');
  }

  async searchProducts(query: string, limit = 20, minPrice?: number, maxPrice?: number) {
    const filter: any = { $text: { $search: query }, isActive: true };
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined) filter.price.$gte = minPrice;
      if (maxPrice !== undefined) filter.price.$lte = maxPrice;
    }
    return this.productModel
      .find(filter, { score: { $meta: 'textScore' } })
      .sort({ score: { $meta: 'textScore' } })
      .limit(limit)
      .populate('seller', 'username avatar')
      .populate('category', 'name slug');
  }

  async searchUsers(query: string, limit = 20) {
    return this.userModel
      .find({ username: { $regex: query, $options: 'i' } })
      .select('username avatar bio followers')
      .limit(limit);
  }

  async searchBoards(query: string, limit = 20) {
    return this.boardModel
      .find({ name: { $regex: query, $options: 'i' }, isPrivate: false })
      .populate('owner', 'username avatar')
      .limit(limit);
  }

  async getSuggestions(query: string) {
    const pins = await this.pinModel
      .find({ tags: { $regex: query, $options: 'i' } })
      .distinct('tags');
    return pins.filter((tag: string) => tag.toLowerCase().includes(query.toLowerCase())).slice(0, 10);
  }
}
