# 🛡️ ShieldBase - Smart Home Security Control Dashboard

### 🎓 Academic Evaluation Metadata
- **Student Name:** [Naeem Akram]
- **Roll Number:** [F24BDOCS1M01027]
- **Course:** Web Technologies (SP26)
- **Program:** BSCS 4th Semester (Sections 1M)
- **Project Assignment:** Individual Capstone Evaluation

---

## 📝 Project Overview
ShieldBase is a lightweight, single-page-driven web application designed to monitor and manage smart home hardware deployments (such as security cameras, automated door locks, and environmental motion sensors). 

This project serves as a comprehensive individual Capstone evaluation demonstrating core web competencies in plain asynchronous JavaScript, semantic markup engineering, dynamic visual feedback, and structured client-server REST resource handling.

---

## 🛠️ Technology Architecture Stack
All layers adhere strictly to the course technology constraints:
- **Frontend Interface Structure:** Semantic HTML5 layouts utilizing structural landmark wrappers (`<nav>`, `<main>`, `<section>`, `<form>`).
- **Visual Design Component Layer:** Bootstrap 5.3.0 framework integrated via CDN links (+5 Bonus Marks formatting).
- **Client Application Drivers:** Native Vanilla JavaScript (Plain modern JS with zero dependencies, third-party frameworks, or libraries like jQuery/React).
- **Mock Relational Backend Server:** JSON Server engine running locally over Node.js providing a mock RESTful endpoint API.
- **Network Request Protocol:** Fetch API utilizing asynchronous `async/await` patterns embedded inside robust structural `try/catch/finally` exception mitigation blocks.

---

## 📂 Project Directory Structure
```text
ShieldBase/
│
├── index.html            # Main User Dashboard Interface (Resource views & enrollment form)
├── admin.html            # Administrative Inventory Control Panel (CRUD controls & statistics summary)
├── style.css             # Premium Custom Cyberpunk Dark Theme Styling (Readability Patch)
├── app.js                # Logical Data Driver for the User Dashboard View (GET & POST)
├── admin.js              # Administrative Operations Engine (GET, PUT, & DELETE Processing)
├── db.json               # Backend Database File (Houses persistent hardware JSON data arrays)
└── README.md             # Core System Setup, Evaluation Metadata, and Documentation