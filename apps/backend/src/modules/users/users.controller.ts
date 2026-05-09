import { Controller, Get, Patch, Post, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get(':id')
  getProfile(@Param('id') id: string) {
    return this.usersService.findById(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  updateProfile(@Param('id') id: string, @Body() body: any, @Request() req) {
    return this.usersService.updateProfile(req.user.userId, body);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/follow')
  follow(@Param('id') id: string, @Request() req) {
    return this.usersService.follow(req.user.userId, id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id/follow')
  unfollow(@Param('id') id: string, @Request() req) {
    return this.usersService.unfollow(req.user.userId, id);
  }

  @Get(':id/followers')
  getFollowers(@Param('id') id: string) {
    return this.usersService.getFollowers(id);
  }

  @Get(':id/following')
  getFollowing(@Param('id') id: string) {
    return this.usersService.getFollowing(id);
  }
}
