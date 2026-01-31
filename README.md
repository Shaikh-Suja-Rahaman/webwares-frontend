# WebWares Tester Frontend

This is a React + Vite + Tailwind application to test the WebWares E-Commerce Backed.

## Setup

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Configure Environment:
    - Edit `.env` to set Backend URL and Admin credentials.
    - Default:
        ```
        VITE_API_BASE_URL=http://localhost:8080
        VITE_ADMIN_EMAIL=admin@example.com
        VITE_ADMIN_PASSWORD=secret
        ```

## Running

```bash
npm run dev
```

## Features

- **Auth**: Register/Login.
- **Products**: List (User), Create/Update/Delete (Admin).
- **Cart**: Add/Update/Remove (User).
- **Orders**: Place Order (User), View My Orders (User).
- **Analytics**: View Summary (Admin).
- **Tools**: Trigger Mock Payment Webhook (Admin > Analytics).
- **Status Panel**: Floating panel showing all API requests and errors.

## Backend Requirements

Ensure the backend is running with the Admin Seeder configured:
```bash
export ADMIN_EMAIL=admin@example.com
export ADMIN_PASSWORD=secret
./mvnw spring-boot:run
```
# webwares-frontend
