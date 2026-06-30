# TMV Admission Assistant - Chatbot

An interactive, responsive web-based AI Chatbot designed to handle student inquiries regarding courses, fees, and admission guidelines for **Tilak Maharashtra Vidyapeeth (TMV), Pune**. The application features a dynamic frontend interface with secure user authentication and persistent chat logs backed by a MySQL database.

---

## 🚀 Features

*   **Intelligent Knowledge Base:** Automatically answers student inquiries regarding courses, fees, admission processes, and university contact data.
*   **User Authentication:** Fully functioning user registration and login portal utilizing password hashing for security.
*   **Persistent Chat Logs:** Automatically syncs chat history to a database, allowing logged-in users to revisit past interactions.
*   **Responsive UI & Quick Reply Chips:** Built using custom CSS and Tailwind CSS, featuring automatic sliding animations, an adaptive layout for mobile devices, and suggested action chips.
*   **Chat History Sidebar:** A slide-out panel allowing users to track or recall previously asked questions.

---

## 📂 Project Structure

```text
├── app.py           # Flask Backend API (Authentication & DB Management)
├── database.sql     # MySQL Database Initialization Schema
├── index.html       # Chatbot User Interface (Tailwind CSS structure)
├── script.js        # Core Interactive Logic, Knowledge Base, & API Connections
└── styles.css       # Custom Animations, Global Theme Variables, & Component Layouts

```

---

## 🛠️ Tech Stack & Dependencies

* **Frontend:** HTML5, Tailwind CSS (via CDN), Native JavaScript (ES6+), Custom CSS
* **Backend:** Python 3.x, Flask, Flask-CORS
* **Security:** Werkzeug (`generate_password_hash`, `check_password_hash`)
* **Database:** MySQL (Compatible with XAMPP / Local MySQL Server), `mysql-connector-python`

---

## ⚡ Setup & Installation

### 1. Database Setup

Ensure you have a local MySQL environment active (such as XAMPP Server).

1. Open your MySQL client (e.g., phpMyAdmin or terminal).
2. Execute the queries inside your `database.sql` setup file to create the schema:
```sql
CREATE DATABASE tmv_admissions;
USE tmv_admissions;

-- Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Chat History Table
CREATE TABLE chat_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    message TEXT NOT NULL,
    sender ENUM('user', 'bot') NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

```



### 2. Configure & Run Backend

1. Open `app.py` and modify the `db_config` variables with your local database credentials if they differ:
```python
db_config = {
    'host': 'localhost',
    'user': 'root',
    'password': 'YOUR_PASSWORD',
    'database': 'tmv_admissions'
}

```


2. Install the necessary Python library dependencies:
```bash
pip install flask flask-cors mysql-connector-python werkzeug

```


3. Boot up the backend API server:
```bash
python app.py

```


The Flask server runs on `http://127.0.0.1:5000/` by default.

### 3. Launch Frontend Interface

Simply open `index.html` in any web browser of your choice, or use a local development server extension (like Live Server in VS Code).

---

## 🔌 API Documentation

| Endpoint | Method | Description |
| --- | --- | --- |
| `/api/register` | `POST` | Registers a new student account. |
| `/api/login` | `POST` | Validates credentials and logs the user in. |
| `/api/chat` | `POST` | Saves individual chat messages sent by the user or chatbot. |
| `/api/history/<user_id>` | `GET` | Fetches the specific chat logs associated with the user account. |

---

## 📝 License

This project is open-source and ready for academic or personal deployments.

```
Author: Rustam Shaikh

```