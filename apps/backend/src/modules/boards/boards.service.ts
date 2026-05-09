import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Board, BoardDocument } from './schemas/board.schema';

@Injectable()
export class BoardsService {
  constructor(@InjectModel(Board.name) private boardModel: Model<BoardDocument>) {}

  async findByUser(userId: string) {
    return this.boardModel.find({ owner: userId }).sort({ createdAt: -1 });
  }

  async findById(id: string) {
    const board = await this.boardModel.findById(id)
      .populate('owner', 'username avatar')
      .populate({ path: 'pins', populate: { path: 'author', select: 'username avatar' } });
    if (!board) throw new NotFoundException('Board non trouvé');
    return board;
  }

  async create(userId: string, data: { name: string; description?: string; isPrivate?: boolean }) {
    return this.boardModel.create({ ...data, owner: userId });
  }

  async update(boardId: string, userId: string, data: any) {
    const board = await this.boardModel.findById(boardId);
    if (!board) throw new NotFoundException();
    if (board.owner.toString() !== userId) throw new ForbiddenException();
    return this.boardModel.findByIdAndUpdate(boardId, data, { new: true });
  }

  async delete(boardId: string, userId: string) {
    const board = await this.boardModel.findById(boardId);
    if (!board) throw new NotFoundException();
    if (board.owner.toString() !== userId) throw new ForbiddenException();
    await board.deleteOne();
    return { message: 'Board supprimé' };
  }

  async addPin(boardId: string, pinId: string, userId: string) {
    const board = await this.boardModel.findById(boardId);
    if (!board) throw new NotFoundException();
    if (board.owner.toString() !== userId) throw new ForbiddenException();
    await this.boardModel.findByIdAndUpdate(boardId, { $addToSet: { pins: pinId } });
    return { message: 'Pin ajouté au board' };
  }

  async removePin(boardId: string, pinId: string, userId: string) {
    const board = await this.boardModel.findById(boardId);
    if (!board) throw new NotFoundException();
    if (board.owner.toString() !== userId) throw new ForbiddenException();
    await this.boardModel.findByIdAndUpdate(boardId, { $pull: { pins: pinId } });
    return { message: 'Pin retiré du board' };
  }
}
