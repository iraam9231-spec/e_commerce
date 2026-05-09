import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { PinsModule } from './modules/pins/pins.module';
import { BoardsModule } from './modules/boards/boards.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { CommentsModule } from './modules/comments/comments.module';
import { ProductsModule } from './modules/products/products.module';
import { OrdersModule } from './modules/orders/orders.module';
import { CartModule } from './modules/cart/cart.module';
import { UploadModule } from './modules/upload/upload.module';
import { SearchModule } from './modules/search/search.module';
import { NotificationsModule } from './modules/notifications/notifications.module';

import * as path from 'path';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: path.resolve(__dirname, '..', '..', '..', '..', '.env') }),
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/pinshop'),
    AuthModule,
    UsersModule,
    PinsModule,
    BoardsModule,
    CategoriesModule,
    CommentsModule,
    ProductsModule,
    OrdersModule,
    CartModule,
    UploadModule,
    SearchModule,
    NotificationsModule,
  ],
})
export class AppModule {}
