# PinShop - TODO Roadmap

## Phase 1 : Setup & Infrastructure
- [ ] Initialiser le monorepo (package.json racine + workspaces)
- [ ] Scaffold backend NestJS (`npx @nestjs/cli new backend`)
- [ ] Scaffold frontend React + Vite (`npx create-vite frontend --template react`)
- [ ] Configurer MongoDB + Mongoose dans NestJS
- [ ] Créer `docker-compose.yml` (MongoDB)
- [ ] Configurer `.env` et `ConfigModule`
- [ ] Installer dépendances : mongoose, @nestjs/mongoose, bcrypt, passport-jwt, cloudinary, multer

## Phase 2 : Auth & Users
- [ ] Créer `AuthModule` : register, login, refresh token
- [ ] Guards JWT (`JwtAuthGuard`)
- [ ] Créer `UsersModule` : CRUD profil, follow/unfollow
- [ ] Schema Mongoose `User` avec index unique email/username
- [ ] Frontend : pages Login, Register, Profile
- [ ] Zustand store `useAuthStore`

## Phase 3 : Pins & Boards
- [ ] Créer `PinsModule` : CRUD pins
- [ ] Schema Mongoose `Pin` avec text index (title, description, tags)
- [ ] Créer `BoardsModule` : CRUD boards, ajouter/retirer pins
- [ ] Schema Mongoose `Board`
- [ ] Like/Unlike/Save endpoints
- [ ] Frontend : PinCard, PinGrid (Masonry CSS), PinDetail
- [ ] Frontend : BoardCard, BoardGrid, BoardDetail
- [ ] Infinite scroll avec cursor-based pagination

## Phase 4 : Upload Média
- [ ] Créer `UploadModule` avec Cloudinary
- [ ] Endpoint upload image (Multer + Cloudinary)
- [ ] Endpoint upload vidéo (Multer + Cloudinary)
- [ ] Génération thumbnail pour vidéos
- [ ] Frontend : composant MediaUpload (drag & drop)
- [ ] Preview avant publication
- [ ] Validation type/taille fichier

## Phase 5 : Catégories & Recherche par Type
- [ ] Créer `CategoriesModule` : CRUD catégories + sous-catégories
- [ ] Schema Mongoose `Category` avec slug unique
- [ ] Seeder catégories initiales (Mode, Déco, Tech, Food, Art, Sport...)
- [ ] Créer `SearchModule` avec endpoints par type
- [ ] MongoDB Text Index sur pins et produits
- [ ] Frontend : SearchBar avec dropdown type (Pins/Produits/Users/Boards)
- [ ] Frontend : FilterPanel (catégorie, prix, date, popularité)
- [ ] Frontend : page SearchResults avec onglets par type
- [ ] Auto-suggestion basée sur tags populaires

## Phase 6 : E-commerce (Products, Cart, Orders)
- [ ] Créer `ProductsModule` : CRUD produits liés aux pins
- [ ] Schema Mongoose `Product`
- [ ] Créer `CartModule` : panier persistant MongoDB
- [ ] Créer `OrdersModule` : création commande, historique
- [ ] Schema Mongoose `Order`
- [ ] Frontend : ProductCard, ShopPage, CartPage
- [ ] Frontend : Checkout flow
- [ ] Zustand store `useCartStore`

## Phase 7 : Comments & Notifications
- [ ] Créer `CommentsModule` : CRUD commentaires sur pins
- [ ] Schema Mongoose `Comment`
- [ ] Créer `NotificationsModule` : like, comment, follow, order
- [ ] Schema Mongoose `Notification`
- [ ] Socket.io pour notifications temps réel
- [ ] Frontend : panneau notifications
- [ ] Frontend : section commentaires sur PinDetail

## Phase 8 : Polish & Deploy
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Dark mode
- [ ] SEO meta tags
- [ ] Rate limiting (throttler NestJS)
- [ ] Validation globale (class-validator pipes)
- [ ] Error handling global (exception filters)
- [ ] Tests unitaires backend (Jest)
- [ ] Build production frontend + backend
- [ ] Déploiement (Railway backend, Vercel frontend)
