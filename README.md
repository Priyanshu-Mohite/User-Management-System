# User Management System

A full-stack User Management System built using Node.js, Express.js, MySQL, and EJS.  
This project demonstrates CRUD operations, RESTful routing, server-side rendering, and database integration.  
Faker.js is used to generate realistic mock user data for testing.

---

## Features

- Create, Read, and Update users
- RESTful routing with Express.js
- Server-side rendering using EJS templates
- Password verification before updating user details
- Method Override to support PATCH requests
- MySQL database integration using mysql2
- Fake data generation using Faker.js

---

## Tech Stack

- Node.js
- Express.js
- MySQL
- EJS
- Faker.js
- Method-Override

---
## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/your-username/user-management-system.git
cd user-management-system
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure MySQL
Update database credentials in app.js if required.

```env
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "delta_app",
  password: "YOUR_PASSWORD"
});

```

### 4. Run the application
```bash
node index.js
```

---

## Author
Priyanshu Mohite
