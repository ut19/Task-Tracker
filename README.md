# MERN Task Tracker Application

A premium, full-stack Task Tracker web application built using the MERN stack (MongoDB, Express, React, Node.js). The application provides an elegant, flat dark-theme dashboard to manage, schedule, filter, and prioritize tasks.

---

## 1. System Architecture

The application is structured as a decoupled client-server architecture with a clear separation of concerns:

```mermaid
graph TD
    subgraph Client ["Client (React Frontend)"]
        A["App.jsx (State & Event Coordinator)"]
        B["UI Components (TaskList, TaskItem, TaskForm, FilterSortBar)"]
        C["api.js (Axios HTTP Client Service)"]
        D["index.css (Flat CSS Stylesheet)"]
    end
    
    subgraph Server ["Server (Express Backend)"]
        E["server.js (Bootstrap & Global Middleware)"]
        F["taskRoutes.js (Express REST Router)"]
        G["taskController.js (CRUD Request Controllers)"]
        H["errorMiddleware.js (Global Unified Error Interceptor)"]
        I["Task.js (Mongoose Model & Schema Validators)"]
    end
    
    subgraph DB ["Database"]
        J[("MongoDB (Local / Atlas Cloud)")]
    end

    %% Client Interactions
    A --> B
    A --> C
    D -.-> B

    %% Communication Channel
    C -- "HTTP REST Request (CORS)" --> E
    
    %% Backend Flow
    E --> F
    F --> G
    G --> I
    I --> J
    G -- "Exception Catch" --> H
    H -- "Formatted JSON Error" --> C
```

### Communication Flow
1.  **User Trigger**: The user interacts with the UI (e.g., toggles status on a task card).
2.  **State Event**: `App.jsx` handles the event and triggers a network request using the `taskService` functions in `api.js`.
3.  **HTTP Request**: Axios formats the request body and queries the backend REST endpoints (overriding CORS via Express middleware).
4.  **Route Match**: `server.js` processes the request and forwards it to `taskRoutes.js`, which calls the correct controller method.
5.  **Database Action**: The controller in `taskController.js` communicates with the `Task` mongoose model, running validations and executing queries in MongoDB.
6.  **Response Handling**: 
    *   If successful, the controller returns a JSON payload (`200 OK` or `201 Created`).
    *   If validation or DB queries fail, the error is passed to `errorMiddleware.js` which standardizes the response to `{ success: false, message: "..." }`.
7.  **UI Update**: The frontend receives the response, immediately updates the local React state, and triggers a Toast notification alert.

---

## 2. File Functions & Responsibilities

| File Path | Layer | Function & Purpose |
| :--- | :--- | :--- |
| **`server/server.js`** | Backend Entry | Bootstraps Express, opens MongoDB connections, registers body-parsers, configures CORS origins, mounts routes, and registers the global error handler. |
| **`server/config/db.js`** | Database Config | Connects Mongoose to the MongoDB database and logs cluster connection states. |
| **`server/models/Task.js`** | Database Schema | Declares Mongoose Task Schema, detailing field constraints (required title, status/priority string enums, optional due dates, and auto timestamps). |
| **`server/routes/taskRoutes.js`**| Routing | Maps HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) and paths to their respective controller handler actions. |
| **`server/controllers/taskController.js`** | Logic Controller | Queries the database. Parses sorting/filtering URL parameters and controls task updates, retrieval, and deletions. |
| **`server/middleware/errorMiddleware.js`** | Middleware | Intercepts Express exceptions (validation failures, bad ObjectIDs, raw JSON syntax errors) and returns a unified JSON format. |
| **`client/src/main.jsx`** | Frontend Entry | Boots React and mounts the main component in the HTML DOM under StrictMode. |
| **`client/src/App.jsx`** | State Coordinator | Holds global application state (active tasks, filtering criteria, modals, loading indicators) and connects CRUD user actions to backend services. |
| **`client/src/services/api.js`** | Network Service | Creates a pre-configured Axios instance using environment variables (`VITE_API_URL`) and exports promise-based requests. |
| **`client/src/components/TaskForm.jsx`** | UI Component | Multi-purpose form for adding or updating tasks. Validates form data on the client side showing inline errors. |
| **`client/src/components/TaskList.jsx`** | UI Component | Maps individual task arrays into components. Provides a visual empty state layout when no matching tasks exist. |
| **`client/src/components/TaskItem.jsx`** | UI Component | Renders the task card, status badges, checked items, overdue indicators, edit triggers, and delete triggers. |
| **`client/src/components/FilterSortBar.jsx`** | UI Component | Controls sorting (date/priority) and status/priority filtering selections. |
| **`client/src/components/Toast.jsx`** | UI Component | Standardized auto-dismissing inline notifications for success and error feedbacks. |
| **`client/src/components/Spinner.jsx`** | UI Component | Visual progress loader visible during API communications. |
| **`client/src/index.css`** | UI Styling | Modern, flat dark-theme CSS design tokens, inputs, layout grids, responsive media queries, and animations. |

---

## 3. Local Development Setup

Follow these steps to run both the frontend and backend servers on your local computer:

### Prerequisites
*   Node.js (v18+ recommended)
*   MongoDB running locally (e.g., `mongodb://localhost:27017`) or a MongoDB Atlas connection string.

### Step 1: Run the Backend Server
1.  Navigate into the `server/` directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up environment configuration:
    *   Duplicate `.env.example` to create a `.env` file:
        ```bash
        cp .env.example .env
        ```
    *   Adjust `MONGO_URI` or `PORT` variables if necessary.
4.  Start the server in development mode (runs on port `5001` with nodemon auto-reloads):
    ```bash
    npm run dev
    ```

### Step 2: Run the Frontend client
1.  Open a new terminal window and navigate into the `client/` directory:
    ```bash
    cd client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up environment configuration:
    *   Duplicate `.env.example` to create a `.env` file:
        ```bash
        cp .env.example .env
        ```
    *   Verify `VITE_API_URL` points to your running server (default is `http://localhost:5001/api`).
4.  Start the React dev server (runs on `http://localhost:5173`):
    ```bash
    npm run dev
    ```

---

## 4. API Endpoints Documentation

All routes are mounted relative to `/api/tasks` on the server port (e.g. `http://localhost:5001/api/tasks`). All JSON request bodies and error responses follow a consistent envelope structure.

### 1. Get All Tasks
*   **Method**: `GET`
*   **Route**: `/api/tasks`
*   **Query Parameters** (Optional):
    *   `status`: Filter by `pending`, `in-progress`, or `completed`.
    *   `priority`: Filter by `low`, `medium`, or `high`.
    *   `sortBy`: Sort by field (e.g., `dueDate`, `createdAt`, `priority`).
    *   `sortOrder`: Sort direction (`asc` or `desc`).
*   **Response Example (200 OK)**:
    ```json
    {
      "success": true,
      "count": 1,
      "data": [
        {
          "_id": "6a409820468e40d90ff06932",
          "title": "Implement Frontend Design",
          "description": "Build high-quality React frontend styled with custom CSS layout",
          "status": "pending",
          "priority": "high",
          "dueDate": "2026-07-10T00:00:00.000Z",
          "createdAt": "2026-06-28T03:42:24.006Z",
          "updatedAt": "2026-06-28T03:42:24.006Z",
          "__v": 0
        }
      ]
    }
    ```

### 2. Get Single Task
*   **Method**: `GET`
*   **Route**: `/api/tasks/:id`
*   **Response Example (200 OK)**:
    ```json
    {
      "success": true,
      "data": {
        "_id": "6a409820468e40d90ff06932",
        "title": "Implement Frontend Design",
        "description": "Build high-quality React frontend styled with custom CSS layout",
        "status": "pending",
        "priority": "high",
        "dueDate": "2026-07-10T00:00:00.000Z",
        "createdAt": "2026-06-28T03:42:24.006Z"
      }
    }
    ```
*   **Error Response Example (404 Not Found)**:
    ```json
    {
      "success": false,
      "message": "Task not found with ID 6a409820468e40d90ff06932"
    }
    ```

### 3. Create Task
*   **Method**: `POST`
*   **Route**: `/api/tasks`
*   **Request Body (JSON)**:
    ```json
    {
      "title": "Verify Backend API",
      "description": "Ensure endpoints return correct HTTP status codes",
      "priority": "high",
      "dueDate": "2026-07-05"
    }
    ```
*   **Response Example (201 Created)**:
    ```json
    {
      "success": true,
      "data": {
        "title": "Verify Backend API",
        "description": "Ensure endpoints return correct HTTP status codes",
        "status": "pending",
        "priority": "high",
        "dueDate": "2026-07-05T00:00:00.000Z",
        "_id": "6a40980b468e40d90ff0692c",
        "createdAt": "2026-06-28T03:42:03.576Z",
        "updatedAt": "2026-06-28T03:42:03.576Z",
        "__v": 0
      }
    }
    ```
*   **Error Response Example (400 Bad Request)**:
    ```json
    {
      "success": false,
      "message": "Please add a task title"
    }
    ```

### 4. Update Task
*   **Method**: `PUT`
*   **Route**: `/api/tasks/:id`
*   **Request Body (JSON)**:
    ```json
    {
      "status": "in-progress",
      "priority": "medium"
    }
    ```
*   **Response Example (200 OK)**:
    ```json
    {
      "success": true,
      "data": {
        "_id": "6a40980b468e40d90ff0692c",
        "title": "Verify Backend API",
        "description": "Ensure endpoints return correct HTTP status codes",
        "status": "in-progress",
        "priority": "medium",
        "dueDate": "2026-07-05T00:00:00.000Z",
        "createdAt": "2026-06-28T03:42:03.576Z",
        "updatedAt": "2026-06-28T03:42:19.118Z",
        "__v": 0
      }
    }
    ```

### 5. Delete Task
*   **Method**: `DELETE`
*   **Route**: `/api/tasks/:id`
*   **Response Example (200 OK)**:
    ```json
    {
      "success": true,
      "message": "Task deleted successfully",
      "data": {}
    }
    ```

---

## 5. Deployment Guide & Checklist

Deploying the client on **Vercel** and the server on **Render** provides a fully managed, robust hosting solution that remains completely free.

### Part A: Database Setup (MongoDB Atlas)
1.  Create a free account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2.  Create a shared cluster (free M0 instance).
3.  In **Network Access**, add IP `0.0.0.0/0` (allows connections from Render's cloud servers).
4.  In **Database Access**, create a user account and save the username/password.
5.  Retrieve the Connection String (format `mongodb+srv://<username>:<password>@cluster0.xxxx.mongodb.net/task_tracker?retryWrites=true&w=majority`).

### Part B: Server Deployment (Render)
1.  Log in to [Render](https://render.com) and create a **New Web Service**.
2.  Link your GitHub Repository.
3.  Set the service details:
    *   **Root Directory**: `server`
    *   **Build Command**: `npm install`
    *   **Start Command**: `npm start`
4.  Add the following **Environment Variables** in Render's dashboard under the service's "Environment" tab:
    *   `PORT`: `10000` (Render binds automatically, but good to have)
    *   `NODE_ENV`: `production`
    *   `MONGO_URI`: `mongodb+srv://<username>:<password>@cluster0.xxxx.mongodb.net/task_tracker?retryWrites=true&w=majority` (your MongoDB Atlas string)
    *   `CLIENT_URL`: `https://your-frontend-app.vercel.app` (Add this *after* obtaining your Vercel URL)
5.  Click **Deploy Web Service** and copy your backend URL (e.g. `https://task-tracker-server.onrender.com`).

### Part C: Frontend Deployment (Vercel)
1.  Log in to [Vercel](https://vercel.com) and click **Add New Project**.
2.  Import your GitHub Repository.
3.  In the Project Configuration:
    *   **Framework Preset**: `Vite`
    *   **Root Directory**: `client`
4.  Expand the **Environment Variables** section and add:
    *   `VITE_API_URL`: `https://task-tracker-server.onrender.com/api` (your deployed Render URL)
5.  Click **Deploy**.
6.  Once deployed, copy your production frontend URL (e.g., `https://task-tracker-client.vercel.app`).
7.  *Crucial Step*: Go back to Render's "Environment" settings on your Web Service, and update the `CLIENT_URL` variable to your new Vercel URL, then trigger a quick restart/re-deploy on Render. This ensures CORS blocks are properly configured for production.
