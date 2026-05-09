import { Controller, Get, Post, Patch, Delete, Param, Body, Query, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PinsService } from './pins.service';

@Controller('pins')
export class PinsController {
  constructor(private pinsService: PinsService) {}

  @Get()
  findAll(@Query('cursor') cursor?: string, @Query('limit') limit?: string) {
    return this.pinsService.findAll(cursor, limit ? parseInt(limit) : 20);
  }

  @Get('category/:slug')
  findByCategory(@Param('slug') slug: string, @Query('cursor') cursor?: string) {
    return this.pinsService.findByCategory(slug, cursor);
  }

  @Get('user/:userId')
  findByUser(@Param('userId') userId: string) {
    return this.pinsService.findByUser(userId);
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.pinsService.findById(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() body: any, @Request() req) {
    return this.pinsService.create(req.user.userId, body);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any, @Request() req) {
    return this.pinsService.update(id, req.user.userId, body);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  delete(@Param('id') id: string, @Request() req) {
    return this.pinsService.delete(id, req.user.userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/like')
  like(@Param('id') id: string, @Request() req) {
    return this.pinsService.like(id, req.user.userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id/like')
  unlike(@Param('id') id: string, @Request() req) {
    return this.pinsService.unlike(id, req.user.userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/save')
  save(@Param('id') id: string, @Request() req) {
    return this.pinsService.save(id, req.user.userId);
  }
}
