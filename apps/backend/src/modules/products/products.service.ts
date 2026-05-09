import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema';

@Injectable()
export class ProductsService {
  constructor(@InjectModel(Product.name) private productModel: Model<ProductDocument>) {}

  async findAll(limit = 20) {
    return this.productModel.find({ isActive: true }).sort({ createdAt: -1 }).limit(limit)
      .populate('seller', 'username avatar').populate('category', 'name slug');
  }

  async findById(id: string) {
    const product = await this.productModel.findById(id)
      .populate('seller', 'username avatar').populate('category', 'name slug').populate('pin');
    if (!product) throw new NotFoundException('Produit non trouvé');
    return product;
  }

  async create(sellerId: string, data: any) {
    return this.productModel.create({ ...data, seller: sellerId });
  }

  async update(id: string, data: any) {
    return this.productModel.findByIdAndUpdate(id, data, { new: true });
  }
}
