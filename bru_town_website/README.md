# stitch_web_next

Next.js project based on your `stitch_web` visual style with:

- Firebase connection (Firestore)
- Menu with images and details
- Cart system (local storage)
- Online order submission
- Payment options: cash or bank
- Reservation booking form

## 1. Install

```bash
npm install
```

## 2. Configure Firebase

Copy `.env.example` to `.env.local` and fill values from Firebase project settings.

## 3. Firestore Collections

- `orders`
- `reservations`

## 4. Run

```bash
npm run dev
```

Open `http://localhost:3000`.
