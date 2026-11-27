# ADpack ERP
### Printing & Packaging Management System

ADpack ERP is a web-based Enterprise Resource Planning (ERP) application designed to support the daily operations of a printing and packaging business.

The system centralizes business operations through a Laravel REST API and a React-based user interface, providing tools for managing customers, orders, invoices, payments, products, inventory, and employees.

## Project Overview

ADpack ERP was developed as a graduation project, with a focus on business process management, backend API development, database relationships, and role-based user interfaces.

## Technology Stack

| Layer | Technologies |
|---|---|
| Backend | PHP, Laravel |
| Frontend | React 19, JavaScript |
| UI Framework | Material UI (MUI) |
| Database | MySQL |
| API Communication | REST API, Axios |
| Routing | React Router |
| Authentication | Laravel Sanctum |

## Main Features

- **Customer Management:** Manage customer information and records.
- **Order Management:** Create and track customer orders.
- **Invoice Management:** Generate and manage invoices.
- **Payment Management:** Record payments and monitor outstanding balances.
- **Product & Inventory Management:** Manage products and stock information.
- **Employee Management:** Maintain employee records.
- **Absence & Overtime Management:** Manage employee attendance-related records.
- **Statistics Dashboard:** Display business-related statistics.
- **Role-Based Access:** Provide different interfaces and access permissions according to user roles.

## Application Architecture

The application is organized into two main components:

```text
ADpack-ERP/
│
├── adpak/                  # Laravel Backend
│   ├── app/
│   ├── config/
│   ├── database/
│   ├── routes/
│   └── public/
│
├── adpakf/                 # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   └── pages/
│   └── package.json
│
├── dbadpack.sql            # Demo database
└── .gitignore
```

## Getting Started

### Prerequisites

Make sure the following tools are installed:

- PHP and Composer
- MySQL
- Node.js and npm

### 1. Clone the Repository

```bash
git clone https://github.com/billel250/ADpack-ERP.git
cd ADpack-ERP
```

### 2. Backend Setup

```bash
cd adpak
composer install
```

Create your local environment file:

```bash
copy .env.example .env
```

Configure your MySQL database connection in `.env`, then generate the application key:

```bash
php artisan key:generate
```

Create the database and initialize its schema using either the provided demo SQL database or the Laravel migrations, according to your setup.

Start the Laravel development server:

```bash
php artisan serve
```

The backend API will be available at:

`http://127.0.0.1:8000`

### 3. Frontend Setup

Open another terminal:

```bash
cd adpakf
npm install
npm start
```

The React application will be available at:

`http://localhost:3000`

**Note:** The frontend API configuration currently uses a local backend URL. Update the API configuration when using a different environment.

## Database

A demo MySQL database export is included in the repository:

`dbadpack.sql`

The database contains demonstration data intended for development purposes.

Do not use the demo database as a production database.

## Developer

**Akenouche Billel**

- GitHub: [billel250](https://github.com/billel250)
- Email: akenouchedev@gmail.com

## Project Status

This repository contains the graduation project source code. Setup and production deployment instructions may require adaptation to the target environment.

---

*Built with Laravel, React, Material UI, and MySQL.*