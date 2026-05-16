# Assignment: Building a Responsive Multi-Language Detector

## 📝 Overview
In this assignment, you will build a full-stack, responsive web application that detects the language of any text provided by a user. 

The primary goal of this project is to understand the role of **Middleware** in backend development. You will create a custom middleware function in Node.js/Express that intercepts an incoming text request, processes it using a language detection library, and enriches the request object before it hits your route handler.

---

## 🏗️ Project Architecture
Your project should follow a clean, separated frontend and backend structure:

```text
lang-detector-project/
├── backend/
│   ├── middleware/
│   │   └── langDetector.js     <-- Custom middleware logic
│   ├── server.js               <-- Express server config & routes
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── DetectorForm.jsx <-- Form component
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

---

## 🛠️ Technical Requirements

### 1. Backend (Node.js & Express)
*   **Initialization**: Initialize a Node.js project using ES modules (`"type": "module"` in `package.json`).
*   **Dependencies**: Install `express`, `cors`, and `franc` (an open-source language detection library).
*   **Custom Middleware**: Build a middleware function in `middleware/langDetector.js` that:
    1. Validates that the `text` field exists and is not empty.
    2. Uses the `franc` library to analyze the text.
    3. Attaches the resulting 3-letter language code (ISO 639-3) to a new property on the request object (`req.languageData`).
    4. Safely calls `next()` to pass control forward.
*   **API Endpoints**: Create a `POST /api/analyze` route that utilizes your custom middleware and returns the final language data as JSON.

### 2. Frontend (React.js & Responsive UI)
*   **User Interface**: Create a text input area (textarea) where users can type or paste text from different languages.
*   **State Management**: Manage states for the user input text, the server response data, error messages, and loading states.
*   **Network Request**: Use the `fetch` API or `axios` to send the text payload to the backend server.
*   **Responsive Design**: The UI must be fully responsive. It must display a spacious layout on desktop computers and stack cleanly into a single-column layout on mobile screens (maximum width of 480px).

---

## 🚀 Getting Started

### Backend Setup
1. Navigate to the backend directory: `cd backend`
2. Install dependencies: `npm install express cors franc`
3. Run your server in development mode: `node server.js` (or use `nodemon`)

### Frontend Setup
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the Vite development server: `npm run dev`

---

## 🎯 Stretch Challenges (For Extra Credit)
To score higher on this assignment, implement one or more of the following:

1.  **Human-Readable Language Names**: The `franc` library returns 3-letter codes like `eng` or `spa`. Enhance your backend middleware with a dictionary map to convert these into clean names like `English` or `Spanish` before responding.
2.  **Input Quality Safeguard**: Short text causes inaccurate language detection. Add logic to disable the submit button and show a warning message if the user enters fewer than 10 characters.
3.  **Recent Search History**: Use React state to remember the last 3 languages detected. Display them at the bottom of the page in a mobile-friendly grid format.

---

## 📋 Submission Guidelines
*   Ensure both your `frontend` and `backend` codebases do **not** include the `node_modules/` folder in your final submission.
*   Include a short screen recording or screenshot of your app working on both desktop and mobile views.


## test data for test this application
Use these sample inputs in the app and verify the returned JSON / displayed languageCode.

## English
Input: Hello, how are you doing today? I am testing the language detector application.
Output: {"success":true,"languageData":{"languageCode":"eng"}}
## French
Input: Bonjour à tous. Ceci est un test pour vérifier si l’application détecte le français.
Output: {"success":true,"languageData":{"languageCode":"fra"}}
## German
Input: Dies ist ein Test des Sprachdetektors. Bitte überprüfe, ob es Deutsch erkennt.
Output: {"success":true,"languageData":{"languageCode":"deu"}}
## Japanese
Input: これはテストです。アプリケーションが日本語を正しく検出するか確認してください。
Output: {"success":true,"languageData":{"languageCode":"jpn"}}
## Russian
Input: Это тест. Проверьте, может ли приложение определить русский язык.
Output: {"success":true,"languageData":{"languageCode":"rus"}}
## Spanish-like text
Input: ¿Cómo estás? Este texto es para verificar que la aplicación detecte español correctamente.
Output: {"success":true,"languageData":{"languageCode":"glg"}}
Note: franc uses ISO 639-3 codes, so English = eng, French = fra, 

## below the language code 

German = deu, Japanese = jpn, Russian = rus. For the Spanish example, franc returned glg on this backend run, which means the app is working but the detector can sometimes confuse similar languages.