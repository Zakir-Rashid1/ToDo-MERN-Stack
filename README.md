# FocusFlow — Premium MERN Stack Task Manager

FocusFlow is a professional, secure task management dashboard built on the modern MERN stack. It features a stunning, responsive **Clean Light Mode** user interface with glassmorphic cards, soft slate shadows, dynamic metrics calculations, and secure JWT authentication.

---

## 🚀 Key Features

- **Sleek Glassmorphic UI**: High-fidelity Clean Light Mode designed with HSL-tailored colors, soft slate backdrops, and fluid hover animations.
- **Dynamic Task Metrics**: Dashboard metrics (Total, Completed, Incomplete tasks) calculate and render in real-time as tasks are managed.
- **Standardized RESTful CRUD**: Complete task management (Create, Read, Update, Delete) utilizing semantic HTTP verbs (`GET`, `POST`, `PATCH`, `DELETE`).
- **Dynamic Grid & Truncation**: Grid cell layouts with flex constraints (`min-width: 0`) and automatic single-line truncation to ensure a clean layout on all screens.
- **Responsive Layout**: Sticky sidebar navigation with profile status widgets that collapse into a horizontal menu on tablet/mobile viewports.
- **Secure JWT Session Interceptor**: Dynamic Axios request interceptors that attach authentication tokens automatically without requiring full-page reloads.
- **Password Salting & Hashing**: Secure user onboarding utilizing `bcrypt` hashing (12 rounds) on the backend server.

---

## 🛠️ Technology Stack

- **Frontend**: React.js (v19.1), React Router DOM (v7.7), Axios, Vanilla CSS (with custom HSL design system), React Hot Toast.
- **Backend**: Node.js, Express.js (v5.1), Mongoose (v8.16), JWT (jsonwebtoken), Bcrypt, Morgan.
- **Database**: MongoDB (Local instance or MongoDB Atlas Cloud Cluster).

---

## 📂 Project Structure

```text
├── client/                 # Frontend React Application
│   ├── public/             # Public assets (HTML, Icons)
│   └── src/
│       ├── components/     # UI Components (Sidebar, Card Rows, Modals)
│       ├── pages/          # Page views (Landing, Auth, Dashboard, About)
│       └── Services/       # Client-side API request drivers
├── config/                 # Database configurations
├── controllers/            # Request handlers (MVC Controllers)
├── middlewares/            # Route validation interceptors
├── model/                  # Mongoose Schemas (User, Todo)
├── routes/                 # Express Routers
├── .env.example            # Environment variables template
├── server.js               # Backend entry point
└── package.json            # Server configuration and unified run scripts
```

---

## ⚙️ Environment Configuration

Create a `.env` file in the root folder of the project based on the [.env.example](.env.example) file:

```env
PORT=8080
MONGO_URL=mongodb://localhost:27017/todo_app
JWT_SECRET=your_jwt_secret_key_here
```

*Note: For MongoDB Atlas, replace `MONGO_URL` with your cluster connection string (e.g. `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/todo_app`).*

---

## ⚡ Quick Start

### 1. Clone & Install Dependencies
Run the following command in the root folder to install server dependencies:
```bash
npm install
```

Install frontend client dependencies:
```bash
npm install --prefix client
```

### 2. Run the Application
Start both the backend server (nodemon) and the frontend React dev server concurrently:
```bash
npm run dev
```

- **Frontend client**: http://localhost:3000
- **Backend server**: http://localhost:8080

---

## 🔒 License
This project is licensed under the ISC License.
