import { Controller, Get, Patch, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { NotificationsService } from './notifications.service';

@UseGuards(AuthGuard('jwt'))
@Controller('notifications')
export class NotificationsController {
  constructor(private notificationsService: NotificationsService) {}

  @Get()
  findAll(@Request() req) { return this.notificationsService.findByUser(req.user.userId); }

  @Patch('read')
  markAsRead(@Request() req) { return this.notificationsService.markAsRead(req.user.userId); }

  @Get('unread-count')
  unreadCount(@Request() req) { return this.notificationsService.countUnread(req.user.userId); }
}
