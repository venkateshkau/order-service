# Order Service

A backend service built with **Node.js**, **TypeScript**, **Express**, and **MongoDB** to practice and demonstrate production-oriented backend engineering concepts.

This project is being built as an interview-focused system, not as a toy CRUD app. The goal is to cover:

- REST API design
- TypeScript backend structure
- MongoDB document modeling
- idempotency
- event-driven processing
- Lambda/serverless-friendly architecture
- production readiness thinking

---

## Goals

This service is intended to help build confidence in:

- designing clean backend layers
- modeling domain entities properly
- handling request validation and failures
- understanding MongoDB trade-offs
- introducing async/event-driven workflows
- preparing for Senior/Staff backend interviews

---

## Planned Scope

### Version 1
- Health endpoint
- Create order API
- Get order by ID API
- List orders API
- MongoDB persistence
- TypeScript types and clean layering

### Version 2
- Idempotency support for create order
- Order status lifecycle
- Event publishing abstraction
- Async order processing simulation

### Version 3
- Serverless/Lambda-friendly handler separation
- Event consumer deduplication
- Observability improvements
- Stronger error handling and production hardening

---

## Tech Stack

- **Node.js**
- **TypeScript**
- **Express**
- **MongoDB**
- **Mongoose**

Planned extensions:
- AWS Lambda
- API Gateway
- EventBridge / SQS
- CloudWatch
- Infrastructure as Code

---

## Architecture Approach

This project follows a layered backend structure.

- **routes**: HTTP route definitions
- **controllers**: request/response handling
- **services**: business logic
- **repositories**: database interaction
- **models**: persistence models
- **types**: TypeScript contracts
- **config**: application and infrastructure configuration
- **utils**: helpers and shared utilities

The intent is to avoid putting all logic in controllers and to keep responsibilities explicit.

---

## Initial Domain

The first domain being implemented is **Order Management**.

### Core entity
An order contains:

- order ID
- customer ID
- items
- total amount
- status
- timestamps

### Initial order states
- `CREATED`
- `PROCESSING`
- `CONFIRMED`
- `FAILED`

These states are intentionally kept small at first to avoid premature complexity.

---

## Design Principles

This project is being built with the following principles:

- domain-first thinking before endpoint coding
- explicit request and response contracts
- server-calculated values instead of trusting client input
- clean separation between transport, business logic, and persistence
- production trade-off awareness
- failure scenarios considered early
- minimal but meaningful scope

---

## API Plan

### Health
- `GET /health`

### Orders
- `POST /api/v1/orders`
- `GET /api/v1/orders/:id`
- `GET /api/v1/orders`

Future:
- cancel order
- idempotent create order
- async processing status updates

---

## MongoDB Modeling Notes

This project uses MongoDB with an aggregate-oriented mindset.

### Planned collections
- `orders`
- `idempotency_keys`
- `processed_events`

### Current modeling direction
- order items will likely be embedded inside the order document
- idempotency keys will be stored separately
- processed events will be stored separately for consumer deduplication

This is being done to support:
- natural aggregate reads
- duplicate request protection
- event processing safety

---

## Running Locally

### Prerequisites
- Node.js
- npm
- MongoDB Atlas or local MongoDB
- TypeScript toolchain

### Environment variables
Create a `.env` file and define at least:

- `PORT`
- `MONGO_URL`

Example:

```env
PORT=3000
MONGO_URL=<your-mongodb-connection-string>
