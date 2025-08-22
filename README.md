# PlanItRight - Full-Stack Event Management System

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Backend](https://img.shields.io/badge/Backend-Spring%20Boot-green.svg)
![Frontend](https://img.shields.io/badge/Frontend-React-blueviolet.svg)

**Live Demo:** [Link to Live Demo - Coming Soon!]

PlanItRight is a comprehensive full-stack event management application designed to streamline the process of planning and organizing events. Built with a powerful Spring Boot backend and a dynamic React frontend, this application provides event organizers with a centralized dashboard to manage every aspect of their events, from guest lists and vendors to tasks and budgets, all secured with modern JWT authentication.

## Screenshots

**Homepage**
*(Drag and drop a screenshot of your beautiful new homepage here)*

**Dashboard**
*(A screenshot of the main dashboard showing the list of events)*

**Event Detail Page**
*(A screenshot of the detailed management page showing the guest list, vendors, tasks, etc.)*

## Key Features

- **Secure User Authentication**:
    -   User registration and login with secure password hashing (BCrypt).
    -   Stateless authentication using JSON Web Tokens (JWT).
    -   Protected routes on both the backend and frontend to ensure only authenticated users can access data.
    -   Dynamic UI that changes based on the user's login status.

- **Complete Event Management (CRUD)**:
    -   Users can create, read, update, and delete their own events.
    -   **Multi-tenant data security**: Users can only view and manage events that they have personally created.

- **Interactive Event Dashboard**:
    -   A central, all-in-one page for managing a specific event.
    -   **Guest Management**: Add guests, track RSVP status (Attending, Pending, Not Attending), and remove guests.
    -   **Vendor Management**: Add vendors with service categories and costs, and remove them as needed.
    -   **Task Checklist**: A dynamic to-do list where tasks can be added, marked as complete (with a strikethrough effect), and deleted.
    -   **Budget Tracker**: Add budget line items with estimated and actual costs. The UI provides a live-updating summary and progress bar to track spending.

- **Polished & Responsive UI**:
    -   Built with `react-bootstrap` for a clean, professional, and mobile-friendly design.
    -   Custom light theme implemented with Sass for a unique brand identity.
    -   Intuitive, multi-section landing page to attract new users.

## Tech Stack & Architecture

This project is a modern full-stack application utilizing a decoupled architecture with a RESTful API backend and a Single Page Application (SPA) frontend.

#### **Backend**
-   **Framework**: Spring Boot 3
-   **Language**: Java 17
-   **Security**: Spring Security 6 with JWT
-   **Database**: Spring Data JPA (Hibernate) with MySQL (for local development) & PostgreSQL (for production)
-   **API**: RESTful APIs built with Spring Web

#### **Frontend**
-   **Framework**: React 18
-   **Language**: JavaScript (ES6+) with JSX
-   **Build Tool**: Vite
-   **UI Library**: React-Bootstrap & Bootstrap 5 (themed with Sass)
-   **Routing**: React Router DOM
-   **API Communication**: Axios
-   **Icons**: React Icons

## Local Setup and Installation

To run this project on your local machine, please follow these steps:

#### **Prerequisites**
-   Java JDK 17 or newer
-   Apache Maven
-   Node.js and npm
-   A local MySQL server instance

#### **Backend Setup**
1.  **Clone the repository:**
    ```bash
    git clone [your-github-repo-url]
    cd PlanItRight/planitright-backend
    ```
2.  **Setup the database:**
    -   Log in to your local MySQL server.
    -   Create a new database and user:
        ```sql
        CREATE DATABASE planitright_db;
        CREATE USER 'planitright_user'@'localhost' IDENTIFIED BY 'your_password';
        GRANT ALL PRIVILEGES ON planitright_db.* TO 'planitright_user'@'localhost';
        ```
3.  **Configure the application:**
    -   Open `src/main/resources/application.properties`.
    -   Update the `spring.datasource.username` and `spring.datasource.password` properties with your MySQL credentials.
4.  **Run the application:**
    ```bash
    mvn spring-boot:run
    ```
    The backend will be running on `http://localhost:8080`.

#### **Frontend Setup**
1.  **Navigate to the frontend directory:**
    ```bash
    # From the root PlanItRight folder
    cd planitright-frontend
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the application:**
    ```bash
    npm run dev
    ```
    The frontend development server will be running on `http://localhost:5173` (or a similar port).

## Author

-   **[Kiran Kumar Reddy Rangayagari]**
-   **GitHub:** [\[Github Profile URL\]](https://github.com/kiran761)
-   **LinkedIn:** [Your LinkedIn Profile URL]