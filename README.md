# Selavu – Expense Tracker (React)

A responsive expense tracker built with React and Vite. Track income and expenses, filter by month, view category-wise spending in a doughnut chart, and export data as CSV.

**Live Demo:** https://expense-tracker-react-mauve-three.vercel.app

## Features

- Add, edit and delete income and expense transactions
- Monthly filter with a dynamic month dropdown
- Category-wise doughnut chart (Chart.js)
- Filter by type (income / expense)
- Dark / light mode toggle (saved in localStorage)
- Export data as CSV
- Data persisted in localStorage

## Tech Stack

- React (hooks: useState, useEffect, useMemo, custom hook)
- Vite
- Chart.js with react-chartjs-2
- CSS3 (variables, Grid, Flexbox)

## Project Structure

- `src/components` – Summary, TransactionForm, CategoryChart, TransactionList
- `src/hooks` – useLocalStorage custom hook
- `src/utils.js` – helper functions

## Run Locally

1. Clone the repository: `git clone https://github.com/Dineshkumar16448/expense-tracker-react.git`
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`

## Vanilla JS Version

The original version built with plain HTML, CSS and JavaScript:
https://github.com/Dineshkumar16448/expense-tracker

## Author

Dineshkumar  
GitHub: [@Dineshkumar16448](https://github.com/Dineshkumar16448)
