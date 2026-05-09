# PinShop - Plateforme E-commerce Style Pinterest

## Overview
PinShop est une plateforme e-commerce visuelle inspirée de Pinterest. Les utilisateurs publient des **pins** (photos/vidéos) de produits, les organisent en **boards**, et peuvent acheter directement. Recherche avancée par **type/catégorie**.

## Tech Stack

| Couche       | Technologie                          |
|-------------|--------------------------------------|
| Frontend    | React 18, Vite, React Router v6     |
| State       | Zustand                             |
| Styling     | CSS Modules + Masonry Layout        |
| Backend     | NestJS 10, Mongoose ODM             |
| Database    | MongoDB 7                           |
| Auth        | JWT (access + refresh tokens)       |
| Upload      | Multer + Cloudinary                 |
| Search      | MongoDB Atlas Search / Text Index   |
| Temps réel  | Socket.io (notifications)           |

## Architecture Monorepo

```
pinshop/
├── apps/
│   ├── frontend/          # React + Vite
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── layout/        # Navbar, Sidebar, Footer
│   │   │   │   ├── pins/          # PinCard, PinGrid, PinDetail
│   │   │   │   ├── boards/        # BoardCard, BoardGrid
│   │   │   │   ├── search/        # SearchBar, FilterPanel, TypeFilter
│   │   │   │   ├── shop/          # ProductCard, Cart, Checkout
│   │   │   │   ├── upload/        # MediaUpload, PinForm
│   │   │   │   └── auth/          # Login, Register, Profile
│   │   │   ├── pages/
│   │   │   │   ├── HomePage.jsx
│   │   │   │   ├── ExplorePage.jsx
│   │   │   │   ├── PinDetailPage.jsx
│   │   │   │   ├── BoardPage.jsx
│   │   │   │   ├── ProfilePage.jsx
│   │   │   │   ├── ShopPage.jsx
│   │   │   │   ├── CartPage.jsx
│   │   │   │   └── SearchResultsPage.jsx
│   │   │   ├── hooks/
│   │   │   ├── stores/            # Zustand stores
│   │   │   ├── services/          # API calls (axios)
│   │   │   ├── utils/
│   │   │   └── App.jsx
│   │   └── vite.config.js
│   │
│   └── backend/           # NestJS
│       └── src/
│           ├── modules/
│           │   ├── auth/          # AuthModule
│           │   ├── users/         # UsersModule
│           │   ├── pins/          # PinsModule
│           │   ├── boards/        # BoardsModule
│           │   ├── categories/    # CategoriesModule
│           │   ├── comments/      # CommentsModule
│           │   ├── likes/         # LikesModule
│           │   ├── products/      # ProductsModule
│           │   ├── orders/        # OrdersModule
│           │   ├── cart/          # CartModule
│           │   ├── upload/        # UploadModule (Cloudinary)
│           │   ├── search/        # SearchModule
│           │   └── notifications/ # NotificationsModule
│           ├── common/
│           │   ├── guards/
│           │   ├── decorators/
│           │   ├── pipes/
│           │   ├── filters/
│           │   └── interceptors/
│           ├── config/
│           └── main.ts
├── package.json
├── .env
└── docker-compose.yml
```

## MongoDB Schemas

### User
```javascript
{
  _id: ObjectId,
  username: String,          // unique
  email: String,             // unique
  passwordHash: String,
  avatar: String,            // URL Cloudinary
  bio: String,
  role: "user" | "seller" | "admin",
  followers: [ObjectId],     // ref: User
  following: [ObjectId],     // ref: User
  savedPins: [ObjectId],     // ref: Pin
  createdAt: Date,
  updatedAt: Date
}
```

### Pin
```javascript
{
  _id: ObjectId,
  author: ObjectId,          // ref: User
  title: String,
  description: String,
  mediaType: "image" | "video",
  mediaUrl: String,          // URL Cloudinary
  thumbnailUrl: String,      // pour vidéos
  width: Number,
  height: Number,
  board: ObjectId,           // ref: Board (optionnel)
  category: ObjectId,        // ref: Category
  tags: [String],
  product: ObjectId,         // ref: Product (si e-commerce)
  likes: [ObjectId],         // ref: User
  likesCount: Number,
  commentsCount: Number,
  saves: Number,
  isPublished: Boolean,
  createdAt: Date,
  updatedAt: Date
}
// Index: { tags: 1 }, { category: 1 }, { title: "text", description: "text", tags: "text" }
```

### Board
```javascript
{
  _id: ObjectId,
  owner: ObjectId,           // ref: User
  name: String,
  description: String,
  coverImage: String,
  pins: [ObjectId],          // ref: Pin
  isPrivate: Boolean,
  collaborators: [ObjectId], // ref: User
  createdAt: Date,
  updatedAt: Date
}
```

### Category
```javascript
{
  _id: ObjectId,
  name: String,              // "Mode", "Déco", "Tech", "Food"...
  slug: String,              // unique
  icon: String,
  color: String,             // hex
  parent: ObjectId,          // ref: Category (sous-catégories)
  pinCount: Number,
  createdAt: Date
}
```

### Product
```javascript
{
  _id: ObjectId,
  seller: ObjectId,          // ref: User (role=seller)
  name: String,
  description: String,
  price: Number,
  currency: "EUR" | "USD",
  stock: Number,
  images: [String],
  category: ObjectId,        // ref: Category
  pin: ObjectId,             // ref: Pin (lié au pin)
  ratings: { average: Number, count: Number },
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Order
```javascript
{
  _id: ObjectId,
  buyer: ObjectId,           // ref: User
  items: [{
    product: ObjectId,       // ref: Product
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  status: "pending" | "paid" | "shipped" | "delivered" | "cancelled",
  shippingAddress: {
    street: String, city: String, zip: String, country: String
  },
  paymentId: String,         // Stripe
  createdAt: Date,
  updatedAt: Date
}
```

### Comment
```javascript
{
  _id: ObjectId,
  pin: ObjectId,             // ref: Pin
  author: ObjectId,          // ref: User
  content: String,
  likes: [ObjectId],
  createdAt: Date
}
```

### Notification
```javascript
{
  _id: ObjectId,
  recipient: ObjectId,       // ref: User
  sender: ObjectId,          // ref: User
  type: "like" | "comment" | "follow" | "order" | "save",
  pin: ObjectId,             // optionnel
  message: String,
  isRead: Boolean,
  createdAt: Date
}
```

## API Endpoints

### Auth
| Method | Route               | Description          |
|--------|---------------------|----------------------|
| POST   | /auth/register      | Inscription          |
| POST   | /auth/login         | Connexion → JWT      |
| POST   | /auth/refresh       | Refresh token        |
| GET    | /auth/me            | Profil connecté      |

### Pins
| Method | Route                        | Description              |
|--------|------------------------------|--------------------------|
| GET    | /pins                        | Feed (infini scroll)     |
| GET    | /pins/:id                    | Détail pin               |
| POST   | /pins                        | Créer pin + upload       |
| PATCH  | /pins/:id                    | Modifier pin             |
| DELETE | /pins/:id                    | Supprimer pin            |
| POST   | /pins/:id/like               | Liker un pin             |
| DELETE | /pins/:id/like               | Unliker                  |
| POST   | /pins/:id/save               | Sauvegarder dans board   |
| GET    | /pins/category/:slug         | Pins par catégorie       |
| GET    | /pins/user/:userId           | Pins d'un utilisateur    |

### Search (par type)
| Method | Route                        | Description              |
|--------|------------------------------|--------------------------|
| GET    | /search?q=&type=             | Recherche globale        |
| GET    | /search/pins?q=&category=    | Chercher pins            |
| GET    | /search/products?q=&min=&max=| Chercher produits        |
| GET    | /search/users?q=             | Chercher utilisateurs    |
| GET    | /search/boards?q=            | Chercher boards          |
| GET    | /search/suggestions?q=       | Auto-complétion          |

### Boards
| Method | Route                   | Description         |
|--------|-------------------------|---------------------|
| GET    | /boards/user/:userId    | Boards d'un user    |
| POST   | /boards                 | Créer board         |
| PATCH  | /boards/:id             | Modifier board      |
| DELETE | /boards/:id             | Supprimer board     |
| POST   | /boards/:id/pins/:pinId | Ajouter pin au board|

### Products & Shop
| Method | Route                   | Description         |
|--------|-------------------------|---------------------|
| GET    | /products               | Liste produits      |
| GET    | /products/:id           | Détail produit      |
| POST   | /products               | Créer produit       |
| POST   | /cart/add               | Ajouter au panier   |
| GET    | /cart                   | Voir panier         |
| POST   | /orders                 | Passer commande     |
| GET    | /orders/my              | Mes commandes       |

### Categories
| Method | Route               | Description              |
|--------|---------------------|--------------------------|
| GET    | /categories         | Toutes les catégories    |
| GET    | /categories/:slug   | Détail + sous-catégories |

### Users
| Method | Route                      | Description         |
|--------|----------------------------|---------------------|
| GET    | /users/:id                 | Profil public       |
| PATCH  | /users/:id                 | Modifier profil     |
| POST   | /users/:id/follow          | Suivre              |
| DELETE | /users/:id/follow          | Ne plus suivre      |
| GET    | /users/:id/followers       | Liste followers     |

### Upload
| Method | Route           | Description              |
|--------|-----------------|--------------------------|
| POST   | /upload/image   | Upload image Cloudinary  |
| POST   | /upload/video   | Upload vidéo Cloudinary  |

## Variables d'environnement (.env)

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/pinshop

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your-refresh-secret
JWT_REFRESH_EXPIRES_IN=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=xxx
CLOUDINARY_API_KEY=xxx
CLOUDINARY_API_SECRET=xxx

# App
PORT=3001
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

## Fonctionnalités Clés

### 1. Masonry Grid (Pinterest Layout)
- CSS Grid avec colonnes variables
- Infinite scroll avec pagination cursor-based
- Lazy loading images/vidéos

### 2. Recherche par Type
- **SearchBar** : input avec dropdown de type (Pins, Produits, Users, Boards)
- **Filtres** : catégorie, prix (produits), date, popularité
- **MongoDB Text Index** sur title, description, tags
- **Auto-suggestion** basée sur tags populaires

### 3. Upload Média
- Drag & drop zone
- Preview avant publication
- Compression côté client avant upload
- Support image (JPEG, PNG, WebP) + vidéo (MP4, WebM)

### 4. E-commerce
- Fiche produit liée à un Pin
- Panier persistant (MongoDB)
- Checkout simple
- Historique commandes

## Docker Compose

```yaml
version: '3.8'
services:
  mongodb:
    image: mongo:7
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db
    environment:
      MONGO_INITDB_DATABASE: pinshop

  backend:
    build: ./apps/backend
    ports:
      - "3001:3001"
    env_file: .env
    depends_on:
      - mongodb

  frontend:
    build: ./apps/frontend
    ports:
      - "5173:5173"
    depends_on:
      - backend

volumes:
  mongo_data:
```
