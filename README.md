# Welth – Full-Stack Personal Finance Management Platform

## 📋 Project Overview

**Welth** is a robust, full-stack web application designed to enable individuals to efficiently track, manage, and analyze their personal financial activities, including income, expenses, and savings.  
The platform offers real-time, secure interactions with a modern, intuitive user interface, providing comprehensive financial insights through interactive visualizations and dashboards.

---

## ⚙️ Technologies Utilized

- **Frontend**: Next.js, Tailwind CSS, Shadcn UI  
- **Backend**: Supabase (PostgreSQL), Prisma, RESTful APIs  
- **Authentication**: Clerk Authentication  
- **Security**: Arcjet Security for data protection and role-based access control (RBAC)  
- **Version Control**: Git  
- **Development Tools**: Visual Studio Code, Postman

---

## 🎯 Key Features

- Real-time CRUD functionality for managing over 100 financial transactions (income, expenses, and savings).
- Comprehensive search, edit, and delete capabilities with persistent state management.
- Interactive visual dashboards featuring bar and pie charts illustrating daily and monthly spending trends.
- Secure authentication and authorization system using Clerk and Arcjet Security.
- Implementation of Role-Based Access Control (RBAC) for fine-grained permission management.
- Robust form validation and error handling to ensure data integrity.

---


## 🚀 Installation and Setup Instructions

1. Clone the repository:
    ```bash
    git clone https://github.com/Gauranga025/Welth.git
    ```

2. Navigate into the project directory:
    ```bash
    cd Welth
    ```

3. Install dependencies:
    ```bash
    npm install
    ```

4. Configure environment variables by setting up a `.env` file based on `.env.example`.

5. Start the development server:
    ```bash
    npm run dev
    ```

6. The application will be available at:
    ```
    http://localhost:3000
    ```

---

## 📄 Author Information

**Gauranga Pradhan**  
GitHub: [https://github.com/Gauranga025](https://github.com/Gauranga025)  
Email: debatasarthak1@gmail.com  
LinkedIn: [https://www.linkedin.com/in/sarthak-debata-0a84912a4/](https://www.linkedin.com/in/sarthak-debata-0a84912a4/)

---

## 🌟 Achievements

- Engineered full-stack applications with features such as RBAC, secure authentication, and interactive dashboards.
- Successfully tested by 10+ users handling over 100 transactions.
- Developed secure real-time applications handling form validations, data persistence, and API integrations.

---

## 📚 Acknowledgements

This project demonstrates hands-on expertise in full-stack web development, focusing on scalability, security, and user experience.  
Built following industry best practices and agile development methodologies.

---

## 📧 Contact

For inquiries or further information, feel free to reach out via email:  
✉️ debatasarthak1@gmail.com

## 📂 Detailed Project Structure
Welth/
├── .next/ # Next.js build output
├── actions/ # Business logic and API actions
├── app/ # Application routes and pages
├── components/ # Reusable React components
├── data/ # Static data files (e.g., categories.js, landing.js)
│ ├── categories.js
│ └── landing.js
├── emails/ # Email templates and services
├── hooks/ # Custom React hooks
├── lib/ # Helper functions and utilities
├── node_modules/ # Installed npm packages
├── prisma/ # Database schema and migrations (Prisma ORM)
├── public/ # Static assets like images, fonts, etc.
├── .env # Environment variables configuration
├── .eslintrc.json # ESLint configuration
├── .gitignore # Files and folders ignored by Git
├── components.json # Component metadata (if applicable)
├── jsconfig.json # JavaScript project configuration
├── middleware.js # Custom middleware functions
├── next.config.mjs # Next.js configuration file
├── package-lock.json # Auto-generated dependency lock file
├── package.json # Project metadata and dependencies
├── postcss.config.mjs # PostCSS configuration
├── README.md # Project documentation
└── tailwind.config.js # Tailwind CSS configuration
