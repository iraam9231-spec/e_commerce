import { Controller, Get, Post, Delete, Body, UseGuards, Request, Param } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CartService } from './cart.service';

@UseGuards(AuthGuard('jwt'))
@Controller('cart')
export class CartController {
  constructor(private cartService: CartService) {}

  @Get()
  getCart(@Request() req) { return this.cartService.getCart(req.user.userId); }

  @Post('add')
  addItem(@Body() body: { productId: string; quantity?: number }, @Request() req) {
    return this.cartService.addItem(req.user.userId, body.productId, body.quantity);
  }

  @Delete('item/:productId')
  removeItem(@Param('productId') productId: string, @Request() req) {
    return this.cartService.removeItem(req.user.userId, productId);
  }

  @Delete('clear')
  clearCart(@Request() req) { return this.cartService.clearCart(req.user.userId); }
}
