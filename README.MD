

  🕐 Chrono – Time Tracking & Project Management Made Easy

Chrono is a full-featured app that helps teams track time, manage projects, and collaborate—built with modern tools and packed with powerful features like voice commands, real-time dashboards, and analytics.

---

  🏗️ How It’s Built

Chrono uses a modern full-stack setup:

-  Frontend : Next.js 14 (with TypeScript, Tailwind CSS, and shadcn/ui)
-  Backend : Java (Spring Boot) with PostgreSQL
-  AI Services : Python (FastAPI) + OpenAI for voice-to-text
-  Auth : JWT + 2FA
-  CI/CD : Jenkins for automated deployment

---

  🚀 What You Can Do with Chrono

  Main Features

- 📅 Drag-and-drop calendar for time tracking
- 🎯 Manage projects and team tasks easily
- ✅ Track tasks, filter by status
- 👥 See real-time team workload and updates
- 📊 Get detailed reports and productivity insights
- 🎮 Earn achievements & see team leaderboards
- 🎤 Log time using your voice (AI-powered)
- 👤 Manage clients with their own portal
- ⚙️ Customize themes, shortcuts, and settings

  Tech Features

- 🔐 Secure login with 2FA
- 📱 Works great on all screen sizes
- 🎨 Clean, modern UI with dark mode
- 📈 Live data and charts
- 🔄 Real-time sync between app parts
- 📄 Export reports as PDFs
- 🌐 Multi-language support

---

  🛠️ Tech Stack Overview

  Frontend

-  Next.js 14 ,  TypeScript ,  Tailwind CSS 
-  shadcn/ui ,  Chart.js ,  react-big-calendar 
-  Forms : `react-hook-form` + `zod`
-  Auth : NextAuth.js
-  DB Client : Prisma

  Backend

-  Spring Boot 3.2.4 ,  Java 17 
-  PostgreSQL  + JPA/Hibernate
-  Spring Security  + JWT
-  Testing : JUnit, Mockito

  AI Services

-  FastAPI (Python 3) 
-  OpenAI  for voice features
-  AWS S3  for file storage

---

  📁 Project Folder Structure

 
chrono/
├── frontend/           Next.js frontend
│   └── src/            Pages, components, types, etc.
├── backend/            Spring Boot backend
│   └── python/         FastAPI for voice services
└── Jenkinsfile         CI/CD pipeline
 

---

  🚀 How to Run It

  What You Need Installed

- Java 17
- Apache Maven
- Node.js (v18+)
- Python 3.8+
- PostgreSQL
- OpenAI API Key
- AWS S3 credentials (for voice file storage)

  Setup Instructions

1.  Clone the project 

 bash
git clone https://github.com/Sardor-lfc/chrono.git
cd chrono
 

2.  Set up environment variables 

Frontend (`frontend/.env.local`):

 env
DATABASE_URL=...
NEXTAUTH_SECRET=...
NEXTAUTH_URL=http://localhost:3000
 

Backend (`backend/.env`):

 env
SPRING_DATASOURCE_URL=...
SPRING_DATASOURCE_USERNAME=...
SPRING_DATASOURCE_PASSWORD=...
JWT_SECRET=...
 

AI Services (`backend/python/.env`):

 env
OPENAI_API_KEY=...
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
...
 

---

  Run in Development Mode

1.  Backend (Spring Boot) 

 bash
cd backend
mvn spring-boot:run
 

2.  AI Services (FastAPI) 

 bash
cd backend/python
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
 

3.  Frontend (Next.js) 

 bash
cd frontend
npm install
npm run dev
 

---

  Run in Production Mode

1.  Build Backend 

 bash
cd backend
mvn clean package
java -jar target/backend-0.0.1-SNAPSHOT.jar
 

2.  Build Frontend 

 bash
cd frontend
npm run build
npm start
 

---

  🧰 Configuration

  Setup Database

1. Create the DB:

 sql
CREATE DATABASE chrono;
 

2. Push schema:

 bash
cd frontend
npx prisma db push
 

---

  Security Notes

- JWTs are used for login
- 2FA is supported (TOTP-based)
- CORS is set up for local dev
- Sessions are stateless

---

  🧪 How to Test

-  Backend tests 

 bash
cd backend
mvn test
 

-  Frontend tests 

 bash
cd frontend
npm run test
 

-  Python (AI) tests 

 bash
cd backend/python
pytest
 

---

  🌐 API Endpoints

  Spring Boot (Port 8080)

-  Login/Register : `/api/auth/login`, `/api/auth/register`
-  2FA : `/api/2fa/enable`, `/api/2fa/verify`
-  Projects : `/api/projects`
-  Tasks : `/api/tasks`
-  Activities : `/api/activities`
-  Sessions : `/api/sessions`
-  Clients : `/api/clients`
-  Team : `/api/team-members`

  FastAPI (Port 8000)

-  Transcribe voice : `POST /transcribe`
-  View/delete transcriptions : `GET /transcriptions`, `DELETE /transcriptions/{filename}`
-  Voice analytics : `GET /analytics`

---

  🚀 Deploying with Jenkins

The Jenkins pipeline:

1. Pulls code from GitHub
2. Caches dependencies
3. Builds and tests everything
4. Deploys to production
5. Monitors deployed services

To use:

- Configure Jenkins with the `Jenkinsfile`
- Add GitHub and env secrets
- Run manually or hook to push events

---

  🤝 Want to Contribute?

1. Fork the repo
2. Make a feature branch
3. Commit your changes
4. Push and open a Pull Request

---

  📄 License

Licensed under the MIT License – see `LICENSE` file.

---

  💬 Need Help?

- 📧 Email: [support@chrono-app.com](mailto:support@chrono-app.com)
- 💬 [Discord Community](https://discord.gg/chrono)
- 📖 [Docs](https://docs.chrono-app.com)

---

  🙌 Thanks To

-  OpenAI  for voice transcription
-  shadcn/ui  for UI components
-  Spring Boot ,  Tailwind , and the  Next.js  team

---

 Built with ❤️ by the Chrono Team 

---

Let me know if you want a one-pager summary version or need it in a different tone (like for a pitch or internal documentation).
