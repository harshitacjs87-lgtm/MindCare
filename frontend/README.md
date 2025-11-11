# 🌿 Mental Health Web App

A simple and interactive React-based mental wellness application that allows users to **register, log in, and access a personal wellness dashboard** featuring affirmations, mindfulness exercises, a mood tracker, and helpful mental health resources.

---

## 🧠 Features

### 🏠 Home Page
- Welcomes users to the website.
- Provides navigation to the registration page.

### 📝 Register Page
- Allows new users to create an account.
- Saves user credentials (email & password) to `localStorage`.
- Redirects to the login page after successful registration.

### 🔐 Login Page
- Authenticates users using credentials stored in `localStorage`.
- Redirects to the **Dashboard** upon successful login.

### 📊 Dashboard
- Displays a welcome message.
- Provides a navigation button to the **Wellness Page**.

### 🌸 Wellness Page
- **Daily Affirmations:** Rotates motivational quotes for positive thinking.
- **Mindful Exercises:** Offers visual guides and short activities.
- **Mood Tracker:** Lets users record their current moods.
- **Helpful Resources:** Links to trusted mental health platforms and apps.

---

## 🧩 Technologies Used

- **React.js** — Frontend library for building user interfaces.
- **React Router DOM (v6)** — For navigation and route handling.
- **CSS3** — For styling and layout.
- **LocalStorage** — For lightweight client-side user data persistence.

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/mental-health-webapp.git
cd mental-health-webapp
