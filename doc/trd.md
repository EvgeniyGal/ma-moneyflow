# Technical Requirements Document

## MoneyFlow – Personal Finance Mobile Application (Android)

### 1. Overview

A modern Android mobile application that allows users to track and manage personal incomes and expenditures. The application provides intuitive interfaces, file attachments for transactions, analytics dashboards, and secure cloud synchronization.

### 2. Architecture

* Frontend: React Native
* Backend: Node.js (Dockerized)
* Database: Neon (PostgreSQL)
* API: REST API
* File Storage: Local storage service (server file system)

### 3. Key Features

#### 3.1 User Accounts

* Email/password authentication
* Secure JWT session management

#### 3.2 Transactions

Users can create, update, delete transactions.

Each transaction includes:

* Type (income or expense)
* Amount
* Currency
* Date and time
* Description
* Quantity (optional)
* Category
* Tags

#### 3.3 File Attachments

Users can upload files such as:

* Bills
* Receipts
* Invoices

Files stored in backend local storage.

#### 3.4 Analytics

* Daily analytics
* Weekly analytics
* Monthly analytics
* Category breakdown

Charts included:

* Pie charts
* Line charts
* Bar charts

### 4. Backend

#### 4.1 Technology Stack

* Node.js
* Express
* PostgreSQL (Neon)
* Docker

#### 4.2 Database Schema

Tables:

Users
Transactions
Categories
Tags
Files

Transactions table fields:

* id
* user_id
* type
* amount
* currency
* quantity
* description
* created_at
* updated_at

### 5. API Endpoints

Auth:
POST /auth/login
POST /auth/register

Transactions:
GET /transactions
POST /transactions
PUT /transactions/:id
DELETE /transactions/:id

Files:
POST /files/upload
GET /files/:id

Analytics:
GET /analytics/daily
GET /analytics/weekly
GET /analytics/monthly

### 6. Mobile App

#### 6.1 Framework

React Native

#### 6.2 Libraries

Navigation:

* react-navigation

State management:

* zustand

UI libraries:

* react-native-paper
* react-native-reanimated
* react-native-gesture-handler

Charts:

* react-native-chart-kit
* victory-native

Storage:

* react-native-mmkv

Forms:

* react-hook-form

Networking:

* axios

File handling:

* react-native-document-picker
* react-native-image-picker

#### 6.3 Screens

* Login screen
* Registration screen
* Dashboard
* Add transaction
* Transaction list
* Transaction details
* Analytics dashboard
* Settings

### 7. UI Requirements

The application must:

* Follow modern design principles
* Use colorful but consistent palette
* Smooth animations
* Gesture support
* Dark mode

### 8. Deployment

Backend deployed using Vercel serverless infrastructure.

Infrastructure:

* Vercel (serverless functions for API)
* Node.js backend deployed via Vercel
* Neon PostgreSQL cloud database
* Environment variables managed via Vercel dashboard

### 9. Security

* Email/password authentication implemented with React-based authentication flow
* Secure JWT authentication issued by backend after login/register
* Password hashing using bcrypt
* HTTPS API for all network communication
* Input validation on both client and server
* Secure token storage using react-native-mmkv
* Protection against common attacks (rate limiting, basic brute-force protection)

### 10. Additional Features

* Export reports (PDF, CSV)
* Multi-currency support
* Budget planning
* AI spending insights
* Recurring transactions (automatic monthly expenses and incomes)
* Cloud backup and synchronization
* Shared family budgets
* Smart notifications for unusual spending
