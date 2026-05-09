import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category, CategoryDocument } from './schemas/category.schema';

@Injectable()
export class CategoriesService {
  constructor(@InjectModel(Category.name) private categoryModel: Model<CategoryDocument>) {}

  async findAll() {
    return this.categoryModel.find({ parent: null }).sort({ name: 1 });
  }

  async findBySlug(slug: string) {
    const category = await this.categoryModel.findOne({ slug });
    const subcategories = await this.categoryModel.find({ parent: category?._id });
    return { category, subcategories };
  }

  async create(data: { name: string; slug: string; icon?: string; color?: string; parent?: string }) {
    return this.categoryModel.create(data);
  }

  async seed() {
    const count = await this.categoryModel.countDocuments();
    if (count > 0) return { message: 'Catégories déjà existantes' };

    const categories = [
      { name: 'Mode', slug: 'mode', icon: '👗', color: '#ec4899' },
      { name: 'Décoration', slug: 'decoration', icon: '🏠', color: '#f59e0b' },
      { name: 'Technologie', slug: 'technologie', icon: '💻', color: '#3b82f6' },
      { name: 'Food', slug: 'food', icon: '🍕', color: '#ef4444' },
      { name: 'Art', slug: 'art', icon: '🎨', color: '#8b5cf6' },
      { name: 'Sport', slug: 'sport', icon: '⚽', color: '#10b981' },
      { name: 'Voyage', slug: 'voyage', icon: '✈️', color: '#06b6d4' },
      { name: 'Beauté', slug: 'beaute', icon: '💄', color: '#f472b6' },
      { name: 'Automobile', slug: 'automobile', icon: '🚗', color: '#6366f1' },
      { name: 'Musique', slug: 'musique', icon: '🎵', color: '#a855f7' },
    ];

    await this.categoryModel.insertMany(categories);
    return { message: '10 catégories créées' };
  }
}
