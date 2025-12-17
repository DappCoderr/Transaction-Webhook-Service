# Transaction Webhook Service

A lightweight service to receives transaction webhooks from external payment
processors (like RazorPay), persist them in MongoDB, and process them asynchronously.

## Table of Contents
- **Overview**: What this service does
- **Features**: Key behaviours
- **Requirements**: System & dependencies
- **Environment**: Required environment variables
- **Install & Run**: How to start the service
- **API**: Endpoints and example payloads
- **Processing**: Background processing behaviour
- **Contributing**: How to help

## Overview

This service exposes a webhook endpoint that accepts transaction data, stores the transaction (ensuring idempotency by `transaction_id`), and schedules background processing which marks the transaction as `PROCESSED` after a short delay.

The project is organized under `src/` and uses Express + Mongoose.

## Features

- Accepts transaction webhooks and persists them to MongoDB
- Idempotent: duplicate `transaction_id` is ignored (accepted)
- Background processing updates transaction status to `PROCESSED`
- Simple REST endpoint to fetch stored transactions

## Requirements

- Node.js (18+ recommended)
- MongoDB instance (connection URI required)

## Environment

Example `.env`:

```
PORT=9999
MONGODB_URI=mongodb://localhost:27017/transactions
```

## Install & Run

Install dependencies:

```bash
npm install
```

Start (development auto-reload using `nodemon` via `npx`):

```bash
npm start
```

## API

- POST `/api/v1/webhooks` — Receive a transaction webhook
![alt text](image.png)

- GET `/api/v1/transactions/:transactionId` — Fetch stored transaction by `transaction_id`
![alt text](image-1.png)

- GET `/` — Health check (returns service status and time)

## Processing

- When a webhook is accepted, a transaction document is created with `status: PROCESSING`.
- The service schedules a background job (30s delay) to update the transaction to `PROCESSED` and set `processed_at`.

## Contributing

- Fork, create a branch, add tests for new behaviour, and open a PR.

## License

This project is provided under the ISC license (see `package.json`).

