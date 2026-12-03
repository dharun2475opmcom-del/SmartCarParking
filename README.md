# SmartPark – Car Parking Booking

This project follows the React CRUD coding style from the supplied Student CRUD ZIP.

## Pages

1. **Slot Booking (`/`)** – choose an available slot and enter name, car registration number, start time and end time.
2. **Booked Details (`/bookings`)** – view saved bookings and cancel a booking.

## Concepts reused from the supplied project

- React `useState` and `useEffect`
- Axios `GET`, `POST` and `DELETE`
- React Router `BrowserRouter`, `Routes`, `Route` and `Link`
- Controlled form inputs (`value` and `onChange`)
- Array `map`, `filter` and `includes`
- JSON Server and a `db.json` data file

No additional state-management library or browser storage is used.

## Run the project

Install Node.js first. Open a terminal in this project folder and run:

```bash
npm install
```

Open **Terminal 1** and start the JSON Server:

```bash
npm run server
```

Open **Terminal 2** in the same project folder and start React:

```bash
npm start
```

The React application opens at `http://localhost:3000` and JSON Server runs at `http://localhost:5000`.

## Booking behavior

- There are 20 sample parking slots.
- A successful booking is saved in `data/db.json` through JSON Server.
- A booked slot is shown as unavailable.
- Cancelling a booking deletes that booking record and makes its slot available again.
- Start and end times are stored with the booking. The current version allows one active booking per slot; it does not yet support separate users reserving the same slot in different time windows.

This is a learning/demo project. It does not include login, payment, hardware sensors or live vehicle detection.
