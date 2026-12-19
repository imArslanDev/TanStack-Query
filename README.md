# TanStack Query (React Query) Mastery — Examples & Cheatsheet

A clean, hands-on collection of **12 practical examples** covering core to advanced concepts of **TanStack Query (React Query)** built with **React + Vite (JavaScript)**. Every concept lives in its own standalone component using the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API so you can easily learn, test, and experiment.

> Looking for quick revision? Check out [`src/Notes + Cheatsheet.md`](src/Notes%20+%20Cheatsheet.md) for concise notes, state tables, timing options, and ready-to-use snippets.

---

## Features & Concepts Covered

| \# | Component | Concept | What It Demonstrates |
| :---: | :--- | :--- | :--- |
| 01 | `01-WithoutTanStackQueryExample.jsx` | Manual Fetching | Traditional `useState` + `useEffect` approach with `AbortController` cleanup |
| 02 | `02-WithTanStackQuery.jsx` | Basic Query | Replacing boilerplate with `useQuery`, caching, and `refetch` |
| 03 | `03-LazyQuery.jsx` | Lazy Queries | Deferring execution with `enabled: false` until a user clicks to load |
| 04 | `04-MutationExample.jsx` | Mutations | Creating server data with `useMutation`, form validation, and `reset()` |
| 05 | `05-CachingExample.jsx` | Caching | Understanding `staleTime`, `gcTime`, `refetchOnWindowFocus`, and remount behavior |
| 06 | `06-InvalidatingQueries.jsx` | Query Invalidation | Manually marking cached queries stale via `queryClient.invalidateQueries()` |
| 07 | `07-OptimisticQueries.jsx` | Optimistic Updates | Instant UI updates with `onMutate`, rollback on `onError`, and `onSettled` sync |
| 08 | `08-Pagination.jsx` | Pagination | Page-based fetching with `keepPreviousData` and next-page prefetching |
| 09 | `09-InfiniteQuery.jsx` | Infinite Scroll / Load More | Appending pages using `useInfiniteQuery` and `getNextPageParam` |
| 10 | `10-DependentQueries.jsx` | Dependent Queries | Chaining queries where the second waits for the first (`enabled: id !== null`) |
| 11 | `11-ParallelQueries.jsx` | Parallel Queries | Concurrent fetching with multiple `useQuery` calls and dynamic `useQueries` |
| 12 | `12-Prefetching.jsx` | Prefetching | Warming the cache on hover/focus via `queryClient.prefetchQuery()` |

---

## Tech Stack

* **React** (JavaScript / JSX)
* **TanStack Query** (`@tanstack/react-query`)
* **Vite** (Fast dev server & build tool)
* **JSONPlaceholder** (Mock REST API for testing)
* **ESLint** (Code linting)

---

## Project Structure

```text
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── 01-WithoutTanStackQueryExample.jsx
│   │   ├── 02-WithTanStackQuery.jsx
│   │   ├── 03-LazyQuery.jsx
│   │   ├── 04-MutationExample.jsx
│   │   ├── 05-CachingExample.jsx
│   │   ├── 06-InvalidatingQueries.jsx
│   │   ├── 07-OptimisticQueries.jsx
│   │   ├── 08-Pagination.jsx
│   │   ├── 09-InfiniteQuery.jsx
│   │   ├── 10-DependentQueries.jsx
│   │   ├── 11-ParallelQueries.jsx
│   │   └── 12-Prefetching.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── Notes + Cheatsheet.md
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

## Getting Started

### Prerequisites

* **Node.js** (v18+ recommended)
* **npm** (or yarn / pnpm)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Build for production**

   ```bash
   npm run build
   ```

5. **Lint the project**

   ```bash
   npm run lint
   ```

---

## Notes on Mock API Behavior

This project uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) for demonstrations. Because it is a mock API, `POST` and `PATCH` requests return simulated success responses without actually persisting changes on the server. When testing **Optimistic Updates** or **Mutations**, invalidating the query afterward will refetch the original mock data—in a real backend, your changes will persist.

---

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to fork the repo and open a pull request.

---

## License

This project is open source and available under the [MIT License](LICENSE).