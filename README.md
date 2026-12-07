# Zomato-Style Food Ordering Platform

A full-stack food ordering application featuring restaurant listings, menu browsing, and order workflows. This project was developed during a Software Development Engineer internship with AICTE and EY Global Delivery Services.

## Technology

- React 18 and Create React App
- Node.js and Express
- MongoDB with Mongoose
- JWT authentication
- bcryptjs for password hashing

## Repository structure

The repository contains a React client and a Node/Express API. The root package manifest includes the client dependencies; backend dependencies are in `backend/package.json`.

## Getting started

### Prerequisites

- Node.js and npm
- MongoDB

### Client

From the repository root:

```bash
npm install
npm start
```

The client development server starts using Create React App.

### API

Install the backend dependencies:

```bash
cd backend
npm install
```

Configure the environment variables required by the API in a local `.env` file, then start the server using the project's entry point.

> Do not commit real credentials or secrets. Add a sanitized `.env.example` when documenting the API configuration.

## Project notes

This repository is a learning and portfolio project. Review the implementation and configuration before deploying it publicly. Add screenshots, a live demo, and complete API setup details as those become available.
