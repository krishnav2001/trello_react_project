# Trello Clone (React + Redux Toolkit)

A Trello-inspired project management application built with **React**, **Vite**, **Ant Design**, **Tailwind CSS**, and a simplified **Redux Toolkit** setup (without `createAsyncThunk` or `.unwrap()`).

## Features

- **Boards Management:** View all boards, create new boards with custom gradient backgrounds, and navigate between boards.
- **Board Details:** View lists and cards for a selected board with persistent board gradients.
- **Lists & Cards:** Add and archive lists, create and delete cards within each list.
- **Card Details & Checklists:** Open a modal for any card to create/delete checklists, add/remove checkitems, and toggle item completion status.
- **Global State with Redux Toolkit:** Centralized state management using standard reducers and direct API calls from components.

## Tech Stack

- **Frontend:** React, Vite, React Router
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`), React-Redux (`react-redux`)
- **UI & Styling:** Ant Design (`antd`), Tailwind CSS
- **Utilities:** `react-helmet-async` for dynamic page titles

## Redux Architecture

This project intentionally uses a **simplified, non-thunk Redux Toolkit pattern**:

- All API calls live in `src/api/*` and are invoked directly inside components using standard `async/await` and `try/catch`.
- Redux slices act purely as direct state setters using standard reducers (no `createAsyncThunk` or `.unwrap()`).
- Local UI states (like form inputs, inline adding flags, and submitting spinners) remain in component state.

### Project Structure

```text
src/
├── api/
│   ├── boards.js
│   ├── lists.js
│   ├── cards.js
│   └── checklists.js
├── components/
│   ├── Navbar.jsx
│   ├── ListColumn.jsx
│   └── CardDetailModal.jsx
├── pages/
│   ├── HomePage.jsx
│   └── BoardsDetailsPage.jsx
├── redux/
│   ├── store.js
│   ├── uiSlice.js
│   ├── boardsSlice.js
│   ├── boardDetailsSlice.js
│   └── checklistsSlice.js
├── utils/
│   └── boardGradients.js
├── App.jsx
└── main.jsx
```

### Redux Slices (`src/redux/`)

- **`store.js`**: Configures the central Redux store combining `ui`, `boards`, `boardDetails`, and `checklists` reducers.
- **`uiSlice.js`**: Manages global UI state such as the Create Board modal (`openCreateBoardModal`, `closeCreateBoardModal`).
- **`boardsSlice.js`**: Stores the list of boards, loading state, and saved board gradients (`setBoardsLoading`, `setBoards`, `setSavedGradients`, `addBoard`).
- **`boardDetailsSlice.js`**: Manages the active board, lists, `cardsByList`, `activeCard`, and loading state (`setBoardLoading`, `setBoardDetails`, `addList`, `removeList`, `addCard`, `removeCard`, `setActiveCard`, `clearActiveCard`, `clearBoardDetails`).
- **`checklistsSlice.js`**: Manages checklists and checkitems for the currently opened card modal (`setChecklistsLoading`, `setChecklists`, `addChecklistToState`, `removeChecklistFromState`, `addCheckItemToState`, `toggleCheckItemInState`, `removeCheckItemFromState`, `resetChecklists`).

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```