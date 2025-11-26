# 🔴⚪ Pokémon Search Engine

A full-stack web application developed as a coding challenge submission. This project features a robust **Spring Boot** backend with caching capabilities and a responsive **React** frontend with a modern UI.

## 🚀 Features

### Backend (Web Service)
- **RESTful API:** Exposes endpoints to fetch Pokémon data via `http://localhost:8080/api/pokemon/{name}`.
- **Performance:** Implements **Server-Side Caching** (LRU logic) using Spring Cache to minimize external API calls and latency.
- **Error Handling:** Gracefully handles 404 errors (invalid names) and external API failures.
- **Architecture:** Clean separation of concerns (Controller vs. Service layer).

### Frontend (UI Layer)
- **Search:** Real-time search functionality with instant feedback.
- **Rich Visualization:** Displays official artwork, type badges (with official colors), height/weight, and abilities.
- **Stats Visualization:** Custom CSS progress bars to visualize Base Stats (HP, Attack, Speed, etc.).
- **Responsive Design:** Centered, mobile-friendly layout with CSS animations and official Pokémon color palettes.

---

## 🛠️ Tech Stack

- **Backend:** Java 17, Spring Boot 4.0, Spring Cache.
- **Frontend:** React.js, Vite, CSS3 (Custom styling, no heavy frameworks).
- **External API:** (https://pokeapi.co/docs/v2)

---

## ⚙️ How to Run Locally

Prerequisites: **Java 17+** and **Node.js** installed on your machine.

### 1. Start the Backend Server
The backend runs on port `8080`.

```bash
cd backend

# Windows
./mvnw spring-boot:run

# Mac/Linux
./mvnw spring-boot:run

### 2. Start the Frontend Application
The frontend runs on port 5173 (default Vite port). Open a new terminal:

Bash

cd frontend

# Install dependencies
npm install

# Start development server
npm run dev


3. Access the App
Open your browser and navigate to: http://localhost:5173

🧠 Design Decisions
Caching Strategy: I used Spring's @Cacheable annotation to store API responses in an in-memory Map. This ensures that repeating queries for the same Pokémon are instant (0ms latency).

Data Handling: I utilized Map<String, Object> for the data transfer object to maintain flexibility with the complex PokeAPI JSON schema without over-engineering the Java classes for this scope.

UI/UX: The interface uses a clean, centered aesthetic with a focus on usability. Error states are clearly communicated to the user (e.g., "Pokémon not found").

📂 Project Structure
pokedex-challenge/
├── backend/         # Java Spring Boot Web Service
├── frontend/        # React + Vite Client
└── README.md        # Project Documentation

