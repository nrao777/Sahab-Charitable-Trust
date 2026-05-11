# 🌿 Sahab Charitable Trust — Official Website

> A full-stack web application for **Sahab Charitable Trust (SCT)**, a non-governmental organization (NGO) committed to social welfare through cancer care support, child education, women empowerment, job placement, and community membership programs.

---

## 📋 Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Pages & Routes](#pages--routes)
- [Getting Started](#getting-started)
- [License](#license)

---

## 🏛️ About the Project

The **Sahab Charitable Trust Website** is a multi-page, server-rendered web application built to represent the trust's digital presence. Visitors can learn about the trust's initiatives, join as members, donate, view the gallery, and contact the team directly.

---

## ✨ Features

- 🏠 **Home Page** — Overview of Sahab Charitable Trust
- ℹ️ **About Page** — Background and story of the trust
- 🎯 **Mission & Objectives** — Detailed pages on goals and purpose
- 🎗️ **Cancer Care** — Cancer patient support programs
- 📚 **Child Education** — Educating underprivileged children
- 👩 **Women Empowerment** — Programs supporting women's growth
- 💼 **Job Placement** — Employment assistance
- 🖼️ **Gallery** — Visual showcase of events and programs
- 🤝 **Membership** — Join SCT or learn why to join
- 💰 **Donation Page** — Support the trust financially
- 📞 **Contact Page** — Contact form for inquiries

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Runtime** | Node.js v22.15.0 |
| **Framework** | Express.js v5 |
| **Template Engine** | EJS + EJS-Mate (layouts) |
| **Styling** | CSS (served via `/public`) |
| **Server Port** | 8080 |

---

## 📁 Project Structure
Sahab-Charitable-Trust/
├── app.js # Main Express server entry point
├── package.json # Project metadata and dependencies
├── public/ # Static assets (CSS, images, JS)
├── routes/
│ └── listing.js # All page routes
└── views/
├── layouts/ # EJS-Mate layout templates
├── includes/ # Reusable partials (navbar, footer)
└── pages/ # Individual page templates
├── index.ejs
├── about.ejs
├── mission.ejs
├── objective.ejs
├── cancer.ejs
├── child.ejs
├── women.ejs
├── job.ejs
├── gallery.ejs
├── join-sct.ejs
├── why-join.ejs
├── donation.ejs
└── contact.ejs


---

## 🗺️ Pages & Routes

| Route | Page File | Description |
|---|---|---|
| `GET /` | `index.ejs` | Home page |
| `GET /listings/about` | `about.ejs` | About the trust |
| `GET /listings/mission` | `mission.ejs` | Trust's mission |
| `GET /listings/objective` | `objective.ejs` | Trust's objectives |
| `GET /listings/cancer-care` | `cancer.ejs` | Cancer care program |
| `GET /listings/child-education` | `child.ejs` | Child education program |
| `GET /listings/women-empowerment` | `women.ejs` | Women empowerment program |
| `GET /listings/job-placement` | `job.ejs` | Job placement assistance |
| `GET /listings/gallery` | `gallery.ejs` | Photo gallery |
| `GET /listings/join-sct` | `join-sct.ejs` | Join SCT membership form |
| `GET /listings/why-join` | `why-join.ejs` | Why join SCT |
| `GET /listings/donation` | `donation.ejs` | Donation page |
| `GET /listings/contact` | `contact.ejs` | Contact form |
| `POST /listings/contact` | — | Submit contact message |
| `POST /listings/join-sct` | — | Submit membership form |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v22.15.0 or higher
- [npm](https://www.npmjs.com/)

### Installation

```bash
git clone https://github.com/nrao777/Sahab-Charitable-Trust.git
cd Sahab-Charitable-Trust
npm install
```

### Running the App

```bash
node app.js
```

Server will start on **http://localhost:8080**

> ⚠️ **Tip:** Add `node_modules/` to your `.gitignore` file to avoid pushing it to GitHub.

---
## 👨‍💻 Author

**Nitesh Yadav**

- GitHub: [@nrao777](https://github.com/nrao777)

---

## 📄 License

This project is licensed under the **ISC License**.

---

<p align="center">Made with ❤️ for social good — Sahab Charitable Trust</p>
