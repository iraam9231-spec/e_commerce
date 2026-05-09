import { Controller, Get, Post, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { OrdersService } from './orders.service';

@UseGuards(AuthGuard('jwt'))
@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Post()
  create(@Body() body: { shippingAddress: any }, @Request() req) {
    return this.ordersService.create(req.user.userId, body.shippingAddress);
  }

  @Get('my')
  findMyOrders(@Request() req) { return this.ordersService.findByUser(req.user.userId); }

  @Get(':id')
  findById(@Param('id') id: string) { return this.ordersService.findById(id); }
}
