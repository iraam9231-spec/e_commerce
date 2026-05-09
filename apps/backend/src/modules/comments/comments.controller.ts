import { Controller, Get, Post, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CommentsService } from './comments.service';

@Controller('comments')
export class CommentsController {
  constructor(private commentsService: CommentsService) {}

  @Get('pin/:pinId')
  findByPin(@Param('pinId') pinId: string) { return this.commentsService.findByPin(pinId); }

  @UseGuards(AuthGuard('jwt'))
  @Post('pin/:pinId')
  create(@Param('pinId') pinId: string, @Body() body: { content: string }, @Request() req) {
    return this.commentsService.create(pinId, req.user.userId, body.content);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  delete(@Param('id') id: string, @Request() req) {
    return this.commentsService.delete(id, req.user.userId);
  }
}
