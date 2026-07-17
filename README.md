# Todo API — Tugas 9 (Pemrograman Web ST084)

REST API CRUD Todo dibangun dengan **NestJS + MySQL (XAMPP) + TypeORM**, sesuai spesifikasi Modul Praktikum 9.

## Stack
- NestJS 11
- TypeORM + mysql2
- class-validator / class-transformer (validasi DTO)
- MySQL via XAMPP (localhost:3306)

## Struktur Folder
```
src/
├── todos/
│   ├── dto/
│   │   ├── create-todo.dto.ts
│   │   └── update-todo.dto.ts
│   ├── entities/
│   │   └── todo.entity.ts
│   ├── todos.controller.ts
│   ├── todos.service.ts
│   └── todos.module.ts
├── app.module.ts
└── main.ts
```

## Entity `Todo`

| Field | Tipe | Keterangan |
|---|---|---|
| id | number | Primary key, auto-generated |
| title | string(100) | Wajib diisi |
| description | text, nullable | Opsional |
| completed | boolean | Default `false` |
| priority | enum | `low` \| `medium` \| `high`, default `low` |
| dueDate | date, nullable | Format `YYYY-MM-DD` |
| createdAt / updatedAt | Date | Otomatis dikelola TypeORM |


## Endpoint

| Method | Endpoint | Deskripsi |
|---|---|---|
| POST | `/api/v1/todos` | Tambah todo baru (dengan validasi) |
| GET | `/api/v1/todos` | Semua todo |
| GET | `/api/v1/todos?completed=true` | Filter todo yang sudah selesai |
| GET | `/api/v1/todos?completed=false` | Filter todo yang belum selesai |
| GET | `/api/v1/todos/:id` | Detail todo berdasarkan ID |
| PUT | `/api/v1/todos/:id` | Update todo |
| DELETE | `/api/v1/todos/:id` | Hapus todo |
