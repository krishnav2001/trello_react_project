# Trello React Clone

A React web application integrated with the Trello REST API using Axios, React Router, Ant Design (`antd`), and Tailwind CSS.

## Features

- **Boards:** View boards on `HomePage`, create new boards, and apply preset gradient backgrounds persisted locally by board ID.
- **Lists:** View open lists in a board, create new lists inline on `BoardsDetailsPage`, and archive lists.
- **Cards:** View cards inside each list column, create new cards, delete cards, and open a card in a detail modal.
- **Checklists & Checkitems:** View, create, and delete checklists inside `CardDetailModal`, plus create, check/uncheck, and delete checkitems.

## Folder Structure

```text
trello_react/
└── Trello_project/
    ├── public/
    ├── src/
    │   ├── api/
    │   │   ├── boards.js
    │   │   ├── cards.js
    │   │   ├── checklists.js
    │   │   ├── client.js
    │   │   └── lists.js
    │   ├── assets/
    │   ├── components/
    │   │   ├── CardDetailModal.jsx
    │   │   ├── ListColumn.jsx
    │   │   └── Navbar.jsx
    │   ├── pages/
    │   │   ├── BoardsDetailsPage.jsx
    │   │   └── HomePage.jsx
    │   ├── utils/
    │   │   └── boardGradients.js
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── README.md
    └── vite.config.js

    ## Setup & Running Locally
    
    1. Navigate to the project directory:
       ```bash
       cd trello_react/Trello_project
       ```
    2. Install dependencies:
       ```bash
       npm install
       ```
    3. Configure your Trello API credentials in `.env` (used by `src/api/client.js`).
    4. Start the development server:
       ```bash
       npm run dev
       ```
    5. Build for production or lint the codebase:
       ```bash
       npm run build
       npm run lint
       ```
