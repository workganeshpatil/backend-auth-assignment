# Scalable Task Management API with Auth & RBAC

Hi there! I'm Ganesh, and this is my submission for the Backend Developer Intern assignment. Instead of just building a basic API, I focused on creating a system that feels "production-ready"—prioritizing security, clear organization, and a smooth user experience.

## Live Demo & Repository
- **GitHub Repo:** [Insert Your Repo Link Here]
- **Frontend UI:** Open `index.html` in any browser to interact with the API.

---

## Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose)
- **Security:** JWT (JSON Web Tokens), Bcrypt.js (Password Hashing)
- **Frontend:** HTML5, Tailwind CSS, JavaScript (Fetch API)

---

## Key Features
1. **Secure Authentication:** User registration and login with encrypted passwords.
2. **JWT Authorization:** Protected routes that require a valid Bearer token.
3. **Role-Based Access Control (RBAC):**
   - **USER:** Can create and view only their own tasks.
   - **ADMIN:** Can view all tasks across the entire system.
4. **Validation & Error Handling:** Centralized logic to handle invalid inputs and API errors.

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | Register a new user (email, password, role) |
| `POST` | `/api/v1/auth/login` | Login and receive a JWT token |

### Tasks (Protected)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/tasks` | Fetch tasks (Filtered by Role) |
| `POST` | `/api/v1/tasks` | Create a new task |

---

## Scalability Note (Technical Architecture)

To ensure this system can handle high traffic and grow into a production-level trading intelligence platform, the following architectural choices were made:

1. **Stateless Design:** By using JWTs instead of server-side sessions, the API is stateless. This allows us to scale horizontally by deploying multiple instances behind a **Load Balancer** (like Nginx).
2. **Database Performance:** For a larger dataset, I would implement **Indexing** on the `userId` and `email` fields in MongoDB to ensure $O(1)$ lookup speeds.
3. **Caching Layer:** Implementing **Redis** for frequently accessed "Task" lists would significantly reduce database load and decrease latency for the end user.
4. **Security Hardening:** The system is prepared for **CORS** configuration and **Rate Limiting** to prevent Brute Force or DDoS attacks.

---

## Setup Instructions
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file with your `MONGO_URI` and `JWT_SECRET`.
4. Start the server using `node server.js`.
5. Open `index.html` in your browser to test the UI.