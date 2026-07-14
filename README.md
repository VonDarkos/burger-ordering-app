# 🍔 Burger Ordering App

Modern burger ordering app built with React, TypeScript, Zustand and React Router.

🔗 **Live Demo**
https://my-burger-store.netlify.app/

---

## 📖 Overview

Burger Ordering App is a modern frontend application that allows users to browse burgers, search and sort products, manage favorites and a persistent shopping cart.

The project focuses on building a scalable React architecture using reusable components, Zustand for global state management and React Router for navigation.

---

## ✨ Features

- 🍔 Browse burger menu
- 🔍 Search burgers
- ↕️ Sort by name and price
- 📄 Burger detail page
- ❤️ Favorites system
- 🛒 Shopping cart
- ➕ Increase / decrease quantity
- 💾 Persistent cart and favorites
- 🚪 Animated cart drawer
- 🔔 Toast notifications
- ⚡ Skeleton loading
- 📱 Responsive layout

---

## 🛠 Tech Stack

- React
- TypeScript
- Vite
- React Router
- Zustand
- CSS
- Fetch API

---

## 📸 Screenshots

![Home](./screenshots/image.png)
![Burger Detail](./screenshots/image-1.png)
![Cart](./screenshots/image-2.png)
![Favorites](./screenshots/image-3.png)

---


## 📂 Project Structure

src/

├── features/

│ ├── burgers/

│ ├── cart/

│ ├── favorites/

│ └── toast/

├── layout/

├── pages/

├── store/

├── hooks/

└── types/

---

## 🧠 Architecture

The application uses multiple Zustand stores following the Single Responsibility Principle.

- BurgerStore
- CartStore
- FavoritesStore
- UIStore
- ToastStore

Filtering logic is handled through a custom hook while URL filters are synchronized using React Router Search Params.

---

## 🚀 Getting Started

```bash
git clone https://github.com/VonDarkos/burger-ordering-app.git

cd burger-ordering-app

npm install

npm run dev