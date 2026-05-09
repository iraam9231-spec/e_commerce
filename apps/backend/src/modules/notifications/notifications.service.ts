import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Notification, NotificationDocument } from './schemas/notification.schema';

@Injectable()
export class NotificationsService {
  constructor(@InjectModel(Notification.name) private notifModel: Model<NotificationDocument>) {}

  async findByUser(userId: string) {
    return this.notifModel.find({ recipient: userId })
      .sort({ createdAt: -1 }).limit(50)
      .populate('sender', 'username avatar')
      .populate('pin', 'title thumbnailUrl mediaUrl');
  }

  async create(data: { recipient: string; sender: string; type: string; pin?: string; message: string }) {
    return this.notifModel.create(data);
  }

  async markAsRead(userId: string) {
    await this.notifModel.updateMany({ recipient: userId, isRead: false }, { isRead: true });
    return { message: 'Notifications marquées comme lues' };
  }

  async countUnread(userId: string) {
    return { count: await this.notifModel.countDocuments({ recipient: userId, isRead: false }) };
  }
}
