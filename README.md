# Astrologer CRM

A simple web-based CRM (Customer Relationship Management) system for astrologers to manage their clients and consultation records.

## Features

- Add, edit, and delete client profiles (name, date of birth, phone, zodiac sign, notes)
- Record consultations with type, date, summary, and fee
- Search clients by name
- Data stored in browser localStorage (no backend required)

## Tech Stack

- HTML, CSS, JavaScript (Vanilla)
- localStorage for data persistence
- No external libraries or frameworks

## How to Run

1. Clone or download this repository
2. Open `index.html` in any modern web browser
3. No installation or server required

## Project Structure

```
├── index.html       # Main HTML structure
├── style.css        # Styling
├── app.js           # Application logic
├── README.md        # Project documentation
└── AI_USAGE.md      # AI usage declaration
```

## Assumptions

- Single-user application (no authentication)
- Data persists only in the browser; clearing browser storage will erase all data
- No backend or database; suitable for local/personal use

## Future Improvements

- Add user authentication
- Backend with a proper database (e.g., Firebase or Node.js + MongoDB)
- Export client data to CSV/PDF
- Appointment scheduling with calendar integration
- Payment tracking and invoicing
