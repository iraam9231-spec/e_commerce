import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Pin, PinDocument } from './schemas/pin.schema';

@Injectable()
export class PinsService {
  constructor(@InjectModel(Pin.name) private pinModel: Model<PinDocument>) {}

  async findAll(cursor?: string, limit = 20) {
    const query: any = { isPublished: true };
    if (cursor) {
      query._id = { $lt: new Types.ObjectId(cursor) };
    }
    const pins = await this.pinModel
      .find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate('author', 'username avatar')
      .populate('category', 'name slug color');

    const nextCursor = pins.length === limit ? pins[pins.length - 1]._id : null;
    return { pins, nextCursor };
  }

  async findById(id: string) {
    const pin = await this.pinModel
      .findById(id)
      .populate('author', 'username avatar bio')
      .populate('category', 'name slug color')
      .populate('product');
    if (!pin) throw new NotFoundException('Pin non trouvé');
    return pin;
  }

  async create(userId: string, data: any) {
    return this.pinModel.create({ ...data, author: userId });
  }

  async update(pinId: string, userId: string, data: any) {
    const pin = await this.pinModel.findById(pinId);
    if (!pin) throw new NotFoundException();
    if (pin.author.toString() !== userId) throw new ForbiddenException();
    return this.pinModel.findByIdAndUpdate(pinId, data, { new: true });
  }

  async delete(pinId: string, userId: string) {
    const pin = await this.pinModel.findById(pinId);
    if (!pin) throw new NotFoundException();
    if (pin.author.toString() !== userId) throw new ForbiddenException();
    await pin.deleteOne();
    return { message: 'Pin supprimé' };
  }

  async like(pinId: string, userId: string) {
    await this.pinModel.findByIdAndUpdate(pinId, {
      $addToSet: { likes: userId },
      $inc: { likesCount: 1 },
    });
    return { message: 'Pin liké' };
  }

  async unlike(pinId: string, userId: string) {
    await this.pinModel.findByIdAndUpdate(pinId, {
      $pull: { likes: userId },
      $inc: { likesCount: -1 },
    });
    return { message: 'Like retiré' };
  }

  async findByCategory(slug: string, cursor?: string, limit = 20) {
    const query: any = { isPublished: true };
    if (cursor) query._id = { $lt: new Types.ObjectId(cursor) };
    return this.pinModel
      .find(query)
      .populate({ path: 'category', match: { slug } })
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate('author', 'username avatar');
  }

  async findByUser(userId: string) {
    return this.pinModel
      .find({ author: userId, isPublished: true })
      .sort({ createdAt: -1 })
      .populate('category', 'name slug color');
  }

  async save(pinId: string, userId: string) {
    await this.pinModel.findByIdAndUpdate(pinId, { $inc: { saves: 1 } });
    return { message: 'Pin sauvegardé' };
  }
}
