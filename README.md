# Employee Directory

A responsive Employee Directory application built using HTML, CSS, TypeScript, and Vite.

## Features

- Fetches employee data from JSONPlaceholder API.
- Displays employee information dynamically.
- Provides live employee search by name.
- Supports case-insensitive searching.
- Handles empty search results.
- Uses reusable generic filtering and sorting utilities.
- Includes Jest unit tests.
- Uses a modular TypeScript architecture.

## Technologies Used

- HTML5
- CSS3
- TypeScript
- Vite
- Jest
- ts-jest
- Git and GitHub

## Project Structure

```text
employee-directory/
├── src/
│   ├── types.ts
│   ├── data.ts
│   ├── utils.ts
│   └── main.ts
├── index.html
├── style.css
├── utils.test.ts
├── jest.config.js
├── tsconfig.json
├── package.json
└── README.md
```

## Module Responsibilities

### types.ts
Defines the Employee interface for type-safe employee data.

### data.ts
Fetches employee information from the JSONPlaceholder API.

### utils.ts
Contains reusable utilities for filtering, sorting, and handling empty search results.

### main.ts
Handles DOM manipulation, employee rendering, search events, and error handling.

### utils.test.ts
Contains Jest unit tests for the reusable utility functions.

## Installation

Clone the repository:

```bash
git clone https://github.com/Srika-A/Employee_Dashboard.git
```

Navigate to the project:

```bash
cd Employee_Dashboard
```

Install dependencies:

```bash
npm install
```

## Running the Application

```bash
npm run dev
```

Open the local URL displayed by Vite.

## Running Unit Tests

```bash
npm test
```

## Production Build

```bash
npm run build
```

