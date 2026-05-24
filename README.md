# RealState-X - Web-Based Real Estate Management System

This project is a full-stack secure real estate CRUD web application developed in accordance with the System Analysis and Design course requirements.

## Features
- **Layered Software Engineering:** Business logic is isolated from express routes to guarantee modularity.
- **JWT Authentication & Data Isolation:** Built-in Register and Login endpoints. Every data entry is strictly isolated and unique per authenticated user.
- **Frontend:** 100% Vanilla JavaScript SPA utilizing asynchronous Fetch API.

## Setup & Reproduction Guide
1. Run `npm install` in the root folder to pull dependencies.
2. Run `npm start` to spin up the Express server at `http://localhost:3000`.
3. Open `http://localhost:3000/api-docs` to access interactive Swagger UI documentation.
4. Run `npm test` to trigger standalone Jest validation tests.