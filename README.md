# React Forms Standardization

Reference architecture and pattern guide for building scalable, type-safe forms in **React / Next.js**, designed to eliminate repetitive form boilerplate and establish consistent validation, state management, and UI integration standards across a team.

## Motivation

Working with complex forms often leads to duplicated controller wiring, inconsistent validation logic, and tight coupling between UI components and form state. This project standardizes form development by combining:

- **Schema-first validation** with **Zod** (`src/users/@types/schema.ts`)
- **Reusable React Hook Form wrappers** (`RHFAutocomplete`, `RHFCheckbox`, `RHFToggleButtonGroup`, `RadioGroup`)
- **Provider-scoped form context** (`UsersProvider`) separated from presentation (`Users`)
- **Server state synchronization** with **TanStack Query** (`queries.ts` / `mutations.ts`)

## Project Structure

```text
src/
├── components/
│   ├── RHFAutocomplete.tsx
│   ├── RHFCheckbox.tsx
│   ├── RHFToggleButtonGroup.tsx
│   └── RadioGroup.tsx
├── constants/
│   └── patterns.ts
├── pages/
│   └── index.tsx
└── users/
    ├── @types/
    │   ├── option.ts
    │   └── schema.ts
    ├── components/
    │   ├── Users.tsx
    │   └── UsersProvider.tsx
    └── service/
        ├── mutations.ts
        └── queries.ts
```

## Tech Stack

- **Framework:** Next.js 15, React 18, TypeScript 5
- **Forms & Validation:** React Hook Form, `@hookform/resolvers`, Zod, `@hookform/devtools`
- **Data Fetching:** TanStack React Query v5, Axios
- **UI & Styling:** Material UI (MUI v5 + Date Pickers), Tailwind CSS v4
- **Code Quality:** ESLint 9, `eslint-config-next`

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run lint checks
npm run lint
```
