# Event Master

A simple event booking system with frontend and backend, using JSON files as data storage (no database required). Users can browse events, book tickets, and admins can manage events. Payment is simulated via a fake Stripe API.

---

## Tech Stack

- Frontend: React, Axios, plain CSS
- Backend: Node.js, Express.js,Mongodb
- Data Storage: JSON files
- Payment Simulation: Stripe placeholder

---

## Features

- Browse available events (concerts, conferences, fairs)
- Admins can create, edit, delete events
- Book tickets for events
- Simulated payment checkout
- Event reminders via cron jobs (optional)

---

## Folder Structure
event-master/
├── backend/
│ ├── server.js
│ ├── routes/
│ │ ├── events.js
│ │ ├── admin.js
│ │ └── payment.js
│ ├── events.json
│ ├── bookings.json
│ └── package.json
├── frontend/
│ ├── src/
│ │ ├── App.js
│ │ └── styles.css
│ ├── public/
│ │ └── index.html
│ └── package.json
└── README.md


---

## Setup Instructions

### 1. Backend

1. Open terminal in `backend/` folder.
2. Install dependencies:

```bash
npm install
Start the backend server:
npm start

2. Frontend

Open a new terminal in frontend/ folder.

Install dependencies:

npm install


Start the frontend:

npm start


Frontend runs on: http://localhost:3000

Make sure backend is running first.

3. Admin Actions

Access the Admin panel on the right side of the frontend.

Add new events or edit existing ones.

Delete events if needed.

4. Booking & Payment

Click Book on any event card.

Fill in your name, email, and number of tickets.

Simulated Stripe checkout will open (just a placeholder link).


