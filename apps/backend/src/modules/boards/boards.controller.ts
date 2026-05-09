import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { BoardsService } from './boards.service';

@Controller('boards')
export class BoardsController {
  constructor(private boardsService: BoardsService) {}

  @Get('user/:userId')
  findByUser(@Param('userId') userId: string) {
    return this.boardsService.findByUser(userId);
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.boardsService.findById(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() body: any, @Request() req) {
    return this.boardsService.create(req.user.userId, body);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any, @Request() req) {
    return this.boardsService.update(id, req.user.userId, body);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  delete(@Param('id') id: string, @Request() req) {
    return this.boardsService.delete(id, req.user.userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/pins/:pinId')
  addPin(@Param('id') id: string, @Param('pinId') pinId: string, @Request() req) {
    return this.boardsService.addPin(id, pinId, req.user.userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id/pins/:pinId')
  removePin(@Param('id') id: string, @Param('pinId') pinId: string, @Request() req) {
    return this.boardsService.removePin(id, pinId, req.user.userId);
  }
}
