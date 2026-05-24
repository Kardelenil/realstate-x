# 🏢 RealState-X - Web-Based Real Estate Management System

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-v18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-4.19-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express">
  <img src="https://img.shields.io/badge/SQLite-3-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite">
  <img src="https://img.shields.io/badge/Jest-15%25_Weight-C21325?style=for-the-badge&logo=jest&logoColor=white" alt="Jest">
</p>

---

## 📌 Project Overview
[cite_start]**RealState-X** is a secure, full-stack real estate listing management system developed in strict compliance with the **Systems Analysis and Design (Spring 2026)** course requirements[cite: 2, 4]. 

[cite_start]The application architecture emphasizes a **Layered Software Engineering Pattern**, ensuring the complete decoupling of complex business logic from the routing layer to enable total testability[cite: 16, 17]. Furthermore, it integrates robust security standards using **JSON Web Tokens (JWT)** to enforce absolute data isolation between unique system entities.

---

## ⚙️ Core Architecture & Features

### 1. Advanced Data Isolation & Security
- **JWT-Driven Middleware:** Restricts all listing management routes behind an authentication layer.
- **Entity Security:** Strict row-level isolation. An authenticated user (e.g., `user1`) can exclusively view, update, or perform delete operations on their own entities. Data interference from external users is cryptographically blocked.
- **Asynchronous DBMS Structure:** The storage layer is built entirely on non-blocking Promise wrappers over SQLite, optimizing performance during standard CRUD operations.

### 2. Functional Matrix
| Feature Block | Method | Endpoint | Access Level | Description |
| :--- | :---: | :--- | :---: | :--- |
| **User Registration** | `POST` | `/api/auth/register` | Public | Registers a new account with hashed password storage. |
| **User Login** | `POST` | `/api/auth/login` | Public | Authenticates credentials and yields a secure 1-hour JWT. |
| **Fetch Listings** | `GET` | `/api/ilanlar` | Private | Retrieves or filters listings owned solely by the session user. |
| **Create Listing** | `POST` | `/api/ilanlar` | Private | Validates input structures and binds the new entry to the user. |
| **Update Listing** | `PUT` | `/api/ilanlar/:id` | Private | Modifies an existing property record after ownership verification. |
| **Remove Listing** | `DELETE` | `/api/ilanlar/:id` | Private | Erases the record permanently if foreign key match succeeds. |

---

## 🛠️ Tech Stack & Constraints

- [cite_start]**Frontend:** Pure Vanilla JavaScript (ES6+), HTML5, CSS3[cite: 25]. [cite_start]Adheres strictly to the Single-Page Application (SPA) workflow, executing asynchronous backend communication via the **Fetch API** without complete DOM reloading[cite: 36, 37]. [cite_start]No heavy external frameworks (React, Vue, Angular) are permitted[cite: 25, 38].
- [cite_start]**Backend:** Node.js with the Express.js framework[cite: 26].
- **Database Layer:** SQLite relational database engine with active foreign key tracking (`PRAGMA foreign_keys = ON`).
- [cite_start]**Testing Layer:** Jest automation for functional state checking and input verification suites.
- [cite_start]**API Specification:** Interactive OpenAPI 3.0 / Swagger UI console rendering[cite: 46].

---

## 🚀 Local Installation & Reproduction Guide

[cite_start]Follow these chronological commands to mount and test the execution ecosystem locally on your station[cite: 43, 44]:

### 1. Clone & Environment Entry
First, clone this repository to your computer and navigate into the target workspace:
```bash
git clone [https://github.com/Kardelenil/real-estate-listing-crud.git](https://github.com/Kardelenil/real-estate-listing-crud.git)
cd real-estate-listing-crud/realstate-x
