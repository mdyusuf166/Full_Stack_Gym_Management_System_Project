# Gym Management System

A production-style full stack gym management system built with:

- Frontend: HTML5, CSS3, Bootstrap 5, JavaScript
- Backend: Node.js, Express.js
- Database: MySQL
- Auth: JWT + bcrypt

## Project Structure

```text
Gym-Management-System/
├── client/
│   ├── css/
│   ├── js/
│   ├── pages/
│   └── images/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── utils/
│   └── database/
├── package.json
└── README.md
```

## Backend Setup

1. Copy `.env.example` to `.env`
2. Put your MySQL credentials inside `.env`
3. Run the SQL script in `server/database/gym_management.sql`
4. Start the server with:

```bash
npm run dev
```

## Notes

- The project is structured in MVC format.
- All API routes are protected using JWT.
- Database configuration uses connection pooling.
- The frontend includes a responsive Bootstrap login and dashboard page.
