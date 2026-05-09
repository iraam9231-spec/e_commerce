import { Controller, Get, Post, Patch, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @Get()
  findAll() { return this.productsService.findAll(); }

  @Get(':id')
  findById(@Param('id') id: string) { return this.productsService.findById(id); }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() body: any, @Request() req) { return this.productsService.create(req.user.userId, body); }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) { return this.productsService.update(id, body); }
}
