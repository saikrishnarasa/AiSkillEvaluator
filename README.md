🚀 AI-Powered Agent for Skill Evaluation & Personalized Content Recommendations

An intelligent adaptive learning system that evaluates users’ skills, generates dynamic tests, identifies weak areas, and recommends personalized content using AI.
This platform creates a focused, efficient, and personalized learning journey for every learner.

👉 Live Demo: https://skillsevaluator.onrender.com

🌟 Overview

Learning new skills is easy — but identifying what you truly know and what to learn next is the real challenge.
This project solves that problem using Generative AI, automated analytics, and smart recommendations.

The system generates tests, evaluates performance, tracks history, identifies weak areas, and recommends targeted YouTube videos to help learners improve faster.

🔥 Key Features
🤖 AI-Generated Questions (Gemini Generative API)

Automatically generates 70+ structured questions in JSON format

Organized by skill and difficulty level

Saves questions directly into the database

Zero manual question creation — fully automated!

🎯 Skill Evaluation Engine

30-question assessments for each skill

Accurate scoring and performance measurement

Identifies incorrect answers → maps them to weak topics

Stores and analyzes weak areas for improvement

🎥 Smart Content Recommendation

Recommends 3 YouTube videos per weak topic

Powered by YouTube Data API v3

Tailored content suggestions for faster learning

🆙 Adaptive Learning Path

Score ≥ 75% → automatic level upgrade

Progresses users through beginner → intermediate → advanced

Helps learners grow at the right pace

🏆 Gamification System

Awards badges for consistency and high performance

Encourages engagement and motivation

🧑‍🎓 Modules
User Module

Register and manage skills

Take tests with AI-generated questions

See accuracy, skill history, and weak topic analysis

Retry or withdraw any skill at any time

Admin Module

Add/manage skills

Manage user accounts

View system-wide analytics

Track user progress and skill usage

📊 Dashboards & Analytics

Skill-wise progress tracking

Accuracy trends

Weak topics visualization

Admin insights on users, skills, attempts, and improvements

🧩 Tech Stack
Frontend

React.js

Zustand (state management)

Backend

Node.js

Express.js

JWT Authentication + Cookie-based login

Database

MongoDB

AI & APIs

Gemini Generative AI (question generation)

YouTube Data API v3 (video recommendations)

🚀 How It Works

User selects a skill

System fetches 30 questions from AI-generated dataset

User completes the test

Engine evaluates correctness

Weak topics are identified

Personalized video recommendations are generated

User improves → level upgrades → badges earned

📁 Project Structure (MERN)
MainProject_SkillEvaluator-main/
│── client/        # React frontend
│── server/        # Node.js + Express backend
│── models/        # MongoDB schemas
│── controllers/   # API logic
│── routes/        # API routes
│── utils/         # Helper functions (AI, scoring, etc.)
│── config/        # DB, environment config
│── README.md

🛠️ Setup Instructions
1. Clone the Repository
git clone https://github.com/your-username/your-repo.git
cd your-repo

2. Install Dependencies

Backend:

cd server
npm install


Frontend:

cd ../client
npm install

3. Configure Environment Variables

Create a .env file in the server folder:

MONGO_URI=your_mongo_url
JWT_SECRET=your_secret
GEMINI_API_KEY=your_key
YOUTUBE_API_KEY=your_key

4. Start the Development Servers

Backend:

npm run dev


Frontend:

npm start

💡 Future Enhancements

AI-based personalized test difficulty

Detailed progress predictions

Mobile application

Leaderboard gamification

🏆 Impact

✔ Eliminates hours of manual checking
✔ Guides learners to focus exactly where they need improvement
✔ Creates a personalized, adaptive learning path
✔ Boosts motivation with badges and gamification
✔ Ideal for educators, training programs, and self-learners

📬 Contact

If you want a custom project description, portfolio write-up, or LinkedIn post, just ask!
