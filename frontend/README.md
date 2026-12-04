# ShowTime React frontend

React + Vite frontend for the Spring Boot BookMyShowClone services.

## Run

Requirements: Node.js 18+, Customer Service on port 8083, Theater Service on port 8080, PostgreSQL and Redis as configured by the backend.

```bash
npm install
npm run dev
```

Open http://localhost:5173. Vite proxies `/customer-api` to `http://localhost:8083` and `/theater-api` to `http://localhost:8080`. Set `VITE_CUSTOMER_API` and `VITE_THEATER_API` in `.env` for deployed API URLs.

## Included

- Movie catalogue and search
- Show discovery by date and language
- Customer account creation
- Seat selection, booking and ticket confirmation
- Booking history, cancellation and ticket status
- Admin UI to add movies, register theatres and schedule shows

## Backend integration

The UI uses the existing CustomerController, TheaterController and AdminController routes. The confirmation button calls `POST /customer/confirmticket/pay?custid=...`; this is the existing backend confirmation endpoint, not a real payment gateway. The current controllers do not expose login or role-based authorization, so the admin page is not secured. Add backend authentication/authorization and a real payment provider before production. The seat UI expects a seat identifier such as `seatno` and a status such as `AVAILABLE`, `BOOKED` or `LOCKED` (common alternative field names are also handled).