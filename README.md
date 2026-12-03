# College Library Management System

A simple academic web project built for first- or second-year engineering students to manage college library books, track availability, and handle book issues and returns.

## Screens & Features

1. **Login Screen**
   - Displays the **College Library Management System** title.
   - Accepts any non-empty **Username** and **Password** to sign in.

2. **Dashboard Screen**
   - Displays a personalized welcome message for the logged-in user.
   - Shows live counts for **Total Books**, **Available Books**, and **Issued Books**.
   - Includes navigation links for **Home**, **Books**, **Issue Book**, and **Return Book** (plus **Logout**).

3. **Book Management Screen**
   - **Add Book** form to add new books with Book ID, Book Name, and Author.
   - **Search Book** input to filter books by Book ID, Book Name, or Author.
   - Availability filter tabs (**All Books**, **Available**, **Issued**).
   - Clean table displaying **Book ID**, **Book Name**, **Author**, **Availability**, and **Issue Book** / **Return Book** action buttons.

## Tech Stack

- **React** with **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Lucide React** (icons)

## Project Structure

```text
src/
├── components/
│   ├── LoginScreen.tsx
│   ├── Navbar.tsx
│   ├── DashboardScreen.tsx
│   └── BookManagementScreen.tsx
├── data/
│   └── sampleBooks.ts
├── types.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Notes

- Uses in-memory sample book data (`src/data/sampleBooks.ts`), so changes reset when the page is refreshed.
- Designed with a simple white background and consistent blue headings and buttons across all screens.
