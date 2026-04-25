# Quick Start Guide - AI Contract Risk Analyzer

## 🚀 Getting Started in 5 Minutes

### Prerequisites
- Node.js (v14+) installed
- MongoDB (either local or MongoDB Atlas cloud)

### Step 1: Frontend Setup

1. In the root project directory, install dependencies:
```bash
npm install
```

2. Start the Vite dev server:
```bash
npm run dev
```

✅ Frontend will be running at `http://localhost:5173`

### Step 2: Backend Setup

1. Open a new terminal and navigate to the server folder:
```bash
cd server
```

2. Install backend dependencies:
```bash
npm install
```

3. Create a `.env` file in the `/server` directory:
```
MONGODB_URI=mongodb://localhost:27017/contract-analyzer
JWT_SECRET=your-super-secret-key-here
PORT=5000
NODE_ENV=development
```

**Note:** If using MongoDB Atlas (cloud), replace the URI with your connection string.

4. Start the backend server:
```bash
npm run dev
```

✅ Backend will be running at `http://localhost:5000`

### Step 3: Using the Application

1. Open your browser to `http://localhost:5173`
2. Click "Sign Up" to create a new account
3. Log in with your credentials
4. Upload a contract (PDF/text) or paste contract text
5. View the analysis results with risk scores, heatmap, and clause breakdown
6. Click on clauses to explore details
7. Export the analysis as PDF

## 📁 Project Structure

```
/
├── src/                 # Frontend React code (Vite)
├── server/              # Backend Node.js/Express code
├── package.json         # Frontend dependencies
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── README.md            # Full documentation
```

## 🔑 Key Features

✅ User authentication with JWT
✅ Contract upload and text input
✅ AI-powered risk analysis
✅ Risk scoring (0-100)
✅ Compliance score calculation
✅ Interactive clause explorer
✅ Risk heatmap visualization
✅ PDF report export
✅ Dark mode support
✅ Responsive design

## 📊 Sample Test Data

Try analyzing one of these sample contract snippets:

```
LICENSE AGREEMENT

This agreement grants the licensee a non-exclusive, non-transferable license 
to use the software. The licensor retains all ownership rights. Any unauthorized 
distribution or modification is prohibited and may result in legal action.

LIMITATION OF LIABILITY: In no event shall the licensor be liable for any 
indirect, incidental, special, or consequential damages arising from this license.
```

## 🛠 Troubleshooting

### Port already in use?
Change the port in `server/.env`:
```
PORT=5001
```

Then update the frontend `.env`:
```
VITE_API_URL=http://localhost:5001/api
```

### MongoDB connection failed?
- Ensure MongoDB is running locally, or
- Use MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- Update the MONGODB_URI in `server/.env`

### CORS errors?
The backend has CORS enabled. If still getting errors:
- Ensure backend is running on the correct port
- Check that `VITE_API_URL` matches the backend URL

## 📚 API Endpoints

### Auth
- `POST /api/auth/signup` - Register
- `POST /api/auth/login` - Login

### Contracts
- `POST /api/contracts/analyze-text` - Analyze contract text
- `POST /api/contracts/analyze` - Analyze uploaded file
- `GET /api/contracts/history` - Get analysis history
- `GET /api/contracts/:id` - Get specific analysis

## 🎨 UI/UX Features

- **Modern Dashboard**: Clean, professional interface
- **Animated Counters**: Smooth number animations for scores
- **Color-Coded Risk**: Green/Yellow/Red risk indicators
- **Interactive Heatmap**: Visual risk distribution
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works on mobile, tablet, and desktop

## 🚀 Production Deployment

### Frontend
```bash
npm run build
# Deploy the `dist` folder to Vercel, Netlify, or GitHub Pages
```

### Backend
Deploy to Heroku, Railway, or similar:
```bash
npm install
npm start
```

Ensure MongoDB is accessible from your hosting provider.

## 📝 Environment Variables

**Frontend (`.env` in root)**
```
VITE_API_URL=http://localhost:5000/api
```

**Backend (`server/.env`)**
```
MONGODB_URI=mongodb://localhost:27017/contract-analyzer
JWT_SECRET=change-this-to-a-secure-string
PORT=5000
NODE_ENV=development
```

## ✨ Next Steps

1. Integrate with a real AI API (OpenAI, Claude, etc.)
2. Add contract comparison feature
3. Implement analysis history
4. Add team collaboration features
5. Create custom risk assessment templates

---

Happy analyzing! 🎉
