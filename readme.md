# NexaMeet

### Connect. Meet. Collaborate.

A full-stack, real-time video conferencing application that makes it easy to connect with people anywhere. Create a meeting, share your Meeting ID, and communicate through live video, audio, chat, and screen sharing.

<p align="center">
  <a href="https://nexameet-fden.onrender.com">
    <img src="https://img.shields.io/badge/Live%20Demo-NexaMeet-8B5CF6?style=for-the-badge" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/WebRTC-Real--Time%20Communication-333333?style=for-the-badge" alt="WebRTC" />
  <img src="https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white" alt="Socket.IO" />

</p>

## Live Demo

**Try NexaMeet:** https://nexameet-fden.onrender.com

NexaMeet is deployed using Render, with separate frontend and backend services and MongoDB Atlas for database management.

## Screenshots

### Landing Page
![NexaMeet Landing Page](screenshots/home.png)

### Authentication Page
![NexaMeet Authentication Page](screenshots/auth.png)

### Meeting Setup
![NexaMeet Meeting Setup](screenshots/prejoin.png)

### Meeting Page
![NexaMeet Meeting Page](screenshots/meeting.png)

## Features

- **User Authentication:** Secure user registration and login with password hashing and JWT-based authentication.
- **Create Meetings:** Start a new one-to-one video meeting.
- **Join Meetings:** Join an existing meeting using a unique Meeting ID.
- **Real-Time Video & Audio:** Communicate through live video and audio using WebRTC.
- **Camera Controls:** Turn your camera on or off during a meeting.
- **Microphone Controls:** Mute or unmute your microphone.
- **Screen Sharing:** Share your screen with the other participant.
- **Real-Time Chat:** Exchange messages during meetings.
- **Device Preview:** Check your camera and microphone before joining a meeting.
- **Responsive Interface:** A clean interface designed for a smooth meeting experience.

## Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| Vite | Frontend development and build tooling |
| React Router | Client-side navigation |
| CSS | Styling and responsive layouts |
| Socket.IO Client | Real-time event communication |
| WebRTC | Peer-to-peer audio and video |
| Lucide React | Interface icons |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend server and API handling |
| Socket.IO | Real-time communication and signaling |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcrypt | Password hashing |
| Joi | Request validation |
| Helmet | HTTP security headers |
| CORS | Cross-origin resource sharing |

## Architecture

NexaMeet follows a client-server architecture with WebRTC for real-time media communication and Socket.IO for real-time event exchange.

### High-Level Communication Flow

```mermaid
flowchart TD
    A[React Frontend] <--> B[Express Backend]
    B <--> C[(MongoDB Atlas)]
    A <--> D[Socket.IO]
    D <--> B
    A <--> E[WebRTC]
    E <--> F[Other Participant]
```

- **React:** Handles the user interface, authentication screens, meeting setup, and meeting experience.
- **Express:** Handles backend application logic and authentication.
- **MongoDB:** Stores application data.
- **Socket.IO:** Enables real-time events and WebRTC signaling.
- **WebRTC:** Enables peer-to-peer audio and video communication.

## Project Structure

```text
NexaMeet/
│
├── BackEnd/
│   ├── app.js
│   ├── package.json
│   └── ... 
│
├── FrontEnd/
│   ├── src/
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── ...
│
└── README.md
```

## Getting Started

Follow these steps to run NexaMeet locally.

### Prerequisites

Make sure you have installed:

- Node.js and npm
- MongoDB (local installation or MongoDB Atlas account)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/nikhilkdevx/NexaMeet.git
```

```bash
cd NexaMeet
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd BackEnd
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `BackEnd` directory:

```env
PORT=9090
MONGODB_URL=your_mongodb_connection_string
JWT_SECERT=your_strong_jwt_secret
FRONTEND_URL=http://localhost:5173/
BACKEND_URL=http://localhost:9090
```

Start the backend server:

```bash
node app.js
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd NexaMeet/FrontEnd
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `FrontEnd` directory:

```env
VITE_BACKEND_URL=http://localhost:9090
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

You should now be able to use NexaMeet locally.

**Note:** The environment variable `JWT_SECERT` retains the name currently used by the application. If you correct its spelling in the backend code, update the environment configuration accordingly.

## Deployment

NexaMeet is deployed using the following services:

| Component | Platform |
|---|---|
| Frontend | Render |
| Backend | Render |
| Database | MongoDB Atlas |

**Live Application:** https://nexameet-fden.onrender.com

**Backend:** https://nexameet-backend-j52d.onrender.com

## Future Improvements

Some areas for future development include:

- Support for group video conferencing.
- Improved connection reliability and error handling.
- Meeting scheduling and management.
- Enhanced meeting controls and user experience.
- Additional features for collaborative communication.

## Learning Outcomes

Building NexaMeet provided hands-on experience with:

- Full-stack application development using React and Node.js.
- Integrating frontend and backend services.
- Implementing authentication and authorization.
- Building real-time applications with Socket.IO.
- Understanding WebRTC and peer-to-peer communication.
- Managing camera and microphone access through browser APIs.
- Implementing screen sharing.
- Working with MongoDB and Mongoose.
- Deploying a full-stack application to production.

## Author

**Nikhil Kumar Kesri**

- GitHub: [@nikhilkdevx](https://github.com/nikhilkdevx)

---

<p align="center">
  Built with ❤️ by Nikhil Kumar Keshari
</p>