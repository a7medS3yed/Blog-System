[README.md](https://github.com/user-attachments/files/23172639/README.md)

# Blog System (Angular + ASP.NET Core)

## 🔥 Overview
A full blogging platform built with **ASP.NET Core 9 (Clean Architecture)** & **Angular 19**.
Supports **JWT Authentication**, **Role-based Authorization** (Admin / Editor / User), Posts, Comments, Categories, Tags & Like/Dislike system.

## 🧱 Features
| Feature | Description |
|--------|-------------|
| Authentication | JWT Login / Register |
| User Roles | Admin, Editor, User |
| Posts | Create, Edit, Delete, Filter, View |
| Comments | Add & Display under posts |
| Reactions | Like / Dislike posts |
| Profile Page | Shows user's posts & comments |
| Dashboard | Manage posts, categories, tags |

## 📦 Requirements
| Software | Version |
|---------|---------|
| .NET SDK | 9.0+ |
| Node.js | 18+ |
| Angular CLI | 19+ |
| SQL Server | Any Edition |

## ⚙️ Backend Setup
### 1) Update Database
```bash
cd BlogSystem.API
dotnet ef database update
```

### 2) Run API
```
dotnet run
```
API will run on: https://localhost:7101

## 🎨 Frontend Setup
```
cd client-app
npm install
ng serve -o
```
App will open on: http://localhost:4200/

## 🔐 Default Users (Seeded)
| Role   | Email                                     | Password   |
| ------ | ----------------------------------------- | ---------- |
| Admin  | [admin@blog.com](mailto:admin@blog.com)   | Admin@123  |
| Editor | [editor@blog.com](mailto:editor@blog.com) | Editor@123 |
| User   | [user@blog.com](mailto:user@blog.com)     | User@123   |

