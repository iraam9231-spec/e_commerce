import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async findById(id: string) {
    const user = await this.userModel.findById(id).select('-passwordHash');
    if (!user) throw new NotFoundException('Utilisateur non trouvé');
    return user;
  }

  async updateProfile(userId: string, updates: Partial<{ username: string; bio: string; avatar: string }>) {
    return this.userModel.findByIdAndUpdate(userId, updates, { new: true }).select('-passwordHash');
  }

  async follow(currentUserId: string, targetUserId: string) {
    await this.userModel.findByIdAndUpdate(currentUserId, { $addToSet: { following: targetUserId } });
    await this.userModel.findByIdAndUpdate(targetUserId, { $addToSet: { followers: currentUserId } });
    return { message: 'Suivi avec succès' };
  }

  async unfollow(currentUserId: string, targetUserId: string) {
    await this.userModel.findByIdAndUpdate(currentUserId, { $pull: { following: targetUserId } });
    await this.userModel.findByIdAndUpdate(targetUserId, { $pull: { followers: currentUserId } });
    return { message: 'Désabonné avec succès' };
  }

  async getFollowers(userId: string) {
    const user = await this.userModel.findById(userId).populate('followers', 'username avatar bio');
    return user?.followers || [];
  }

  async getFollowing(userId: string) {
    const user = await this.userModel.findById(userId).populate('following', 'username avatar bio');
    return user?.following || [];
  }
}
