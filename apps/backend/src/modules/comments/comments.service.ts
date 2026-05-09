import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Comment, CommentDocument } from './schemas/comment.schema';
import { Pin, PinDocument } from '../pins/schemas/pin.schema';

@Injectable()
export class CommentsService {
  constructor(
    @InjectModel(Comment.name) private commentModel: Model<CommentDocument>,
    @InjectModel(Pin.name) private pinModel: Model<PinDocument>,
  ) {}

  async findByPin(pinId: string) {
    return this.commentModel.find({ pin: pinId })
      .sort({ createdAt: -1 }).populate('author', 'username avatar');
  }

  async create(pinId: string, userId: string, content: string) {
    const comment = await this.commentModel.create({ pin: pinId, author: userId, content });
    await this.pinModel.findByIdAndUpdate(pinId, { $inc: { commentsCount: 1 } });
    return comment.populate('author', 'username avatar');
  }

  async delete(commentId: string, userId: string) {
    const comment = await this.commentModel.findById(commentId);
    if (comment && comment.author.toString() === userId) {
      await this.pinModel.findByIdAndUpdate(comment.pin, { $inc: { commentsCount: -1 } });
      await comment.deleteOne();
    }
    return { message: 'Commentaire supprimé' };
  }
}
