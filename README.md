# B2C E-Commerce Platform

**A full-stack storefront and back-office built during an immersion internship at Hydra Net TN: Laravel REST API, React + TypeScript SPA, MySQL persistence, JWT auth, cart, checkout and admin dashboard — all runnable with Docker Compose.**

[![Laravel](https://img.shields.io/badge/Laravel-11-FF2D20?style=flat-square&logo=laravel&logoColor=white)](https://laravel.com/)
[![PHP](https://img.shields.io/badge/PHP-8.3-777BB4?style=flat-square&logo=php&logoColor=white)](https://www.php.net/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![JWT](https://img.shields.io/badge/Auth-JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white)](https://docker.com/)

## Context

The host company was managing its catalogue, customer requests and order tracking across phone calls, messages and scattered spreadsheets. This platform puts the catalogue and order history in one place, with each order traceable from request to delivery.

> **Note on this repository:** the original internship codebase was not retained. This repository is a **clean-room implementation of the same specification** (Laravel API + React/TypeScript UI + MySQL schema + Docker workflow), written from the architecture and requirements documented in the internship report. It is intentionally self-contained and free of any company-private data.

## Architecture

```mermaid
flowchart LR
    subgraph Client["React 18 + TypeScript SPA (Vite)"]
        CAT[Catalog / filters / search]
        PDP[Product detail]
        CART[Cart drawer + cart page]
        CHECK[Checkout]
        ACCT[Login / orders]
        ADMIN[Admin dashboard]
    end

    subgraph API["Laravel 11 REST API"]
        AUTH[JWT auth + RBAC middleware]
        PROD[Products / categories]
        CARTAPI[Cart service]
        ORDER["Checkout transaction<br/>stock lock + decrement"]
        STATS[Admin stats]
    end

    DB[(MySQL 8)]

    Client -->|"/api · Bearer JWT"| AUTH
    AUTH --> PROD & CARTAPI & ORDER & STATS
    PROD & CARTAPI & ORDER & STATS <--> DB
```

## Features

**Storefront**
- Paginated, filterable and searchable catalogue (category, price, text, sorting).
- Product detail page with stock visibility and add-to-cart.
- Persistent cart (localStorage in the SPA, server-side cart in the API for signed-in users).
- Checkout with shipping address + payment method, order confirmation and order history.

**Back-office**
- JWT authentication with a customer/admin role split (`jwt` + `admin` middleware).
- Product CRUD with `FormRequest` validation and API resources.
- Admin dashboard: users, products, low-stock count, orders and revenue.
- Order status workflow: `pending → paid → shipped → delivered` (or `cancelled`).

**Data integrity**
- Checkout runs in a single `DB::transaction` with `lockForUpdate()` on products, preventing overselling under concurrent requests.
- Stock is decremented atomically and the cart is cleared in the same transaction.
- Soft deletes on products/users; foreign keys with cascade rules in migrations.

## Database schema

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    USER ||--o{ ADDRESS : has
    USER ||--o| CART : owns
    CATEGORY ||--o{ PRODUCT : contains
    PRODUCT ||--o{ PRODUCT_IMAGE : has
    CART ||--o{ CART_ITEM : contains
    PRODUCT ||--o{ CART_ITEM : "added to"
    ORDER ||--o{ ORDER_ITEM : contains
    ORDER ||--o| PAYMENT : "paid by"
    PRODUCT ||--o{ ORDER_ITEM : "ordered as"
```

## API reference

Base URL: `http://localhost:8000/api`. Protected routes require `Authorization: Bearer <token>`; admin routes also require a user with `role = admin`.

| Group | Method | Endpoint | Auth |
|---|---|---|---|
| Auth | `POST` | `/register`, `/login` | public |
| Auth | `POST` | `/logout`, `/refresh` · `GET` `/me` | JWT |
| Catalogue | `GET` | `/categories` | JWT |
| Catalogue | `GET` | `/products?category=&search=&sort=&min_price=&max_price&per_page=` | JWT |
| Catalogue | `GET` | `/products/{slug}` | JWT |
| Cart | `GET` | `/cart` · `POST` `/cart/items` · `PATCH|DELETE` `/cart/items/{item}` | JWT |
| Orders | `POST` | `/checkout` · `GET` `/orders`, `/orders/{order}` | JWT |
| Admin | `GET` | `/admin/stats`, `/admin/orders` | admin |
| Admin | `POST|PUT|DELETE` | `/admin/products` | admin |
| Admin | `PATCH` | `/admin/orders/{order}/status` | admin |

## Quick start

### Docker (recommended)

```bash
cp backend/.env.example backend/.env     # optional: set JWT_SECRET to a long random value
docker compose up --build
# Frontend: http://localhost:5173   API: http://localhost:8000
docker compose exec backend php artisan migrate --seed
```

Seeded accounts: `admin@example.com` / `customer@example.com`, password `password123`.

### Local development

```bash
# Backend
cd backend
composer install
cp .env.example .env                      # point DB_* at your MySQL instance
php artisan key:generate
php artisan jwt:secret
php artisan migrate --seed
php artisan serve                         # http://localhost:8000

# Frontend (new terminal)
cd frontend
npm install
cp .env.example .env
npm run dev                               # http://localhost:5173
```

Run the tests (in-memory SQLite, no MySQL needed):

```bash
cd backend && php artisan test
cd frontend && npm run typecheck && npm run build
```

The SPA degrades gracefully: if the API is unreachable it falls back to a seeded demo catalogue, so the UI can be explored without starting the backend.

## Project structure

```
B2C-Ecommerce-Platform/
├── backend/                 Laravel 11 API
│   ├── app/Http/Controllers/Api/   auth, products, cart, orders, admin
│   ├── app/Http/Middleware/        JwtMiddleware, IsAdmin
│   ├── app/Http/Requests|Resources validation + JSON shaping
│   ├── app/Models/                 User, Category, Product, Cart, Order, Payment…
│   ├── database/migrations|seeders|factories
│   ├── routes/api.php
│   ├── tests/Feature/ProductApiTest.php
│   └── Dockerfile
├── frontend/                React 18 + TypeScript (Vite, Tailwind)
│   ├── src/api/             typed axios client with JWT interceptor
│   ├── src/context/         AuthContext, CartContext
│   ├── src/components/      Navbar, filters, product card, cart drawer
│   └── src/pages/           catalog, product, cart, checkout, login, orders, admin
├── docker-compose.yml       MySQL + Laravel (PHP-FPM/Nginx) + SPA
```

## Roadmap

- [ ] Product reviews/ratings (present in the original requirements diagram)
- [ ] Real payment gateway integration (currently records a pending `Payment`)
- [ ] Email order confirmations
- [ ] Image upload endpoint (currently seeded placeholder paths)

## Contact

[Mohamed Koussay Ben Messadi](https://github.com/koussay-messaadi) · mohamedkoussay.benmessadi@esprit.tn

Built with Aymen Laabidi during the Hydra Net TN immersion internship (2025–2026).
