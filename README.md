# User Management System - MERN Stack

This is a full-stack User Management System built with the MERN (MongoDB, Express, React, Node.js) stack.

## Project Structure

- `backend/`: Contains the Node.js/Express.js server and MongoDB models.
- `frontend/`: Contains the React.js client-side application.

## Getting Started

Follow these steps to set up and run the project locally.

### 1. Backend Setup

1.  Navigate into the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `backend` directory based on `.env.example`:
    ```
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/user-management-db
    JWT_SECRET=supersecretjwtkey
    JWT_EXPIRE=1h
    ```
    *   **MONGO_URI**: Replace with your MongoDB connection string. If you have MongoDB installed locally, the default should work.
    *   **JWT_SECRET**: Use a strong, random string for production.
4.  Start the backend server:
    ```bash
    npm run dev
    ```
    The backend server will run on `http://localhost:5000` (or your specified PORT).

### 2. Frontend Setup

1.  Navigate into the `frontend` directory (in a new terminal tab/window):
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the React development server:
    ```bash
    npm start
    ```
    The frontend application will open in your browser, usually at `http://localhost:3000`.

## Features (Initial Scaffold)

-   User Registration and Login
-   JSON Web Token (JWT) based authentication
-   Protected routes for authenticated users
-   Basic Role Management (Create/Read Roles)
-   User Management (Create/Read/Update/Delete Users) by administrators
-   Frontend pages for Home, Login, Register, Admin Dashboard, User Management.

## Next Steps

-   Implement password reset functionality.
-   Refine role-based access control with detailed permissions.
-   Build out the administrative user interface.
-   Add validation and error handling.
-   Integrate with external services (LDAP/Active Directory, HR systems) as per user stories.
