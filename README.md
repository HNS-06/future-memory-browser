<<<<<<< HEAD
# future-memory-browser
=======
# Future Memory Browser

A full-stack, AI-powered timeline application that tracks your past, present, and predicted future memories. Built with React, Vite, Node.js, Express, MongoDB, Socket.IO, and Google's Gemini AI.

## Project Architecture

- **Frontend**: React + Vite (Port 3001)
- **Backend / API**: Node.js + Express (Port 4000)
- **Database**: MongoDB mapping persistent JSON records
- **Real-time Sync**: Socket.IO broadcasts updates to all active tabs seamlessly without reloading
- **AI Brain**: Gemini 2.5 Flash dynamically handles emotion reading and autonomous future predictions

---

## 🚀 How to Run the App

**Prerequisites:** 
- Node.js (v18+)
- MongoDB running locally on `mongodb://localhost:27017`

### 1. Setup Environment
Ensure your `.env` at the root of the project contains:
```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/future-memory
GEMINI_API_KEY=<Your_Gemini_API_Key_Here>
```

### 2. Install & Start
```bash
npm install
npm run dev
```
Both the Frontend UI and Backend Server will natively boot concurrently. Open [http://localhost:3001](http://localhost:3001) in your browser.

---

## 🧠 How to Use It

### 1. The Timeline
Your memories will instantly stream down the vertical timeline UI in descending order. 

### 2. Seed a Memory (Trigger AI Emotion)
Click the **"Seed New Memory"** button to add an event.
- Enter a Title, Description, and an Image URL.
- Once submitted, **Gemini AI** intercepts the memory text in real-time, interprets its semantic weight, and tags it with a raw emotion (e.g. *Peace, Excitement, Contemplation*).
- You will immediately see the new memory glow inside your timeline via WebSockets, with the emotion label securely tethered.

### 3. The Future Predictor (Trigger Generative Futures)
There is an autonomous "ghost in the machine". 
Every time you seed a *Past* or *Present* memory, there is a **30% mathematical chance** that the backend Gemini engine will scan your last 5 memories, synthesize your core themes, and **hallucinate a completely original "Future Memory"**. 
- These predictions will violently manifest in the UI marked with `"Predicted"` status flags and stylized visual glitches.
- They possess a "probability" stat showcasing the AI's confidence in that timeline occurring.

### 4. Activity Logs
Check the **Right Sidebar**, it traces live system activity as memories sync in and out, serving as your debugger HUD.
>>>>>>> 22fc041 (Initial Commit)
