# Product CRUD API

## Project Overview

This project is a Product Management REST API developed using **Node.js and Express.js**.

The API allows users to create, retrieve, update and delete products using standard HTTP methods.

Product information is stored in an in-memory JavaScript array without using a database.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman
- Nodemon
- Git and GitHub

## Product Features

Each product contains the following 10 properties:

| No. | Property | Description |
|---|---|---|
| 1 | productName | Name of the product |
| 2 | productCode | Unique product code |
| 3 | Description | Product description |
| 4 | brand | Product brand |
| 5 | category | Product category |
| 6 | size | Product size |
| 7 | colour | Product colour |
| 8 | quantity | Available stock quantity |
| 9 | price | Product price |
| 10 | status | Product availability status |

Each product also has an automatically generated ID.

## CRUD Operations

The API supports the following operations:

| Operation | HTTP Method | Endpoint | Description |
|---|---|---|---|
| Create Product | POST | `/products` | Creates a new product |
| Get All Products | GET | `/products` | Retrieves all products |
| Get Product by ID | GET | `/products/:id` | Retrieves a specific product |
| Update Product | PUT | `/products/:id` | Updates an existing product |
| Delete Product | DELETE | `/products/:id` | Deletes a product |

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd product-crud-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the application

For development:

```bash
npm run dev
```

Alternatively:

```bash
npm start
```

The server runs on:

```text
http://localhost:3005
```

## API Testing with Postman

The API was tested using Postman.

### Create a Product

**Method:** POST

**Endpoint:** `http://localhost:3005/products`

**Request Body:**

```json
{
  "productName": "Cement",
  "productCode": "CEM001",
  "Description": "50kg bag of cement for construction",
  "brand": "Dangote",
  "category": "Building Materials",
  "size": "50kg",
  "colour": "Grey",
  "quantity": 100,
  "price": 10500,
  "status": "Available"
}
```

### Get All Products

**Method:** GET

**Endpoint:** `http://localhost:3005/products`

### Get Product by ID

**Method:** GET

**Endpoint:** `http://localhost:3005/products/1`

### Update Product

**Method:** PUT

**Endpoint:** `http://localhost:3005/products/1`

### Delete Product

**Method:** DELETE

**Endpoint:** `http://localhost:3005/products/1`

## HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Product created successfully |
| 400 | Bad request |
| 404 | Product not found |
| 500 | Internal server error |

## Data Storage

This project uses in-memory storage through a JavaScript array.

**Note:** Product data is temporary and will be lost whenever the server restarts. No permanent database is connected.

## Project Evidence

The following screenshots demonstrate the implementation and testing of the Product CRUD API using Postman.

### 1. Server Running Successfully

Evidence of the Express server running successfully on port 3005.

![Server Running](image-1.png))

### 2. Create Product – POST

Evidence showing successful product creation using the POST request.
![Create Product](image.png)

**Expected Status Code:** 201 Created

### 3. Get All Products – GET

Evidence showing the retrieval of all available products.

**Expected Status Code:** 200 OK

![Get All Products](image-2.png)

### 4. Get Product by ID – GET

Evidence showing successful retrieval of a specific product using its ID.

**Expected Status Code:** 200 OK

![Get Product by ID](evidence/(image-3.png))

## Learning Outcomes

Through this project, I practised:

- Building RESTful APIs with Express.js.
- Implementing CRUD operations.
- Working with JavaScript arrays and objects.
- Handling HTTP requests and responses.
- Using Express middleware.
- Testing API endpoints with Postman.
- Managing project versions with Git and GitHub.

## Author

**Chidimma Okoli**

Backend Development Assignment

---

*This project was developed as part of my backend development learning journey.*