# AI Contract Risk Analyzer

A full-stack web application for analyzing contracts using AI to identify risks, compliance issues, and provide detailed explanations.

## Features

- 🔐 **User Authentication**: Email/password signup and login with JWT tokens
- 📄 **Contract Upload**: Upload PDF/text files or paste contract text
- 🎯 **Risk Analysis**: AI-powered analysis of contract clauses with risk scoring
- 📊 **Visual Dashboard**: Interactive dashboard with risk scores, heatmaps, and clause breakdown
- 🎨 **Dark Mode**: Professional dark/light theme support
- 📥 **PDF Export**: Download analysis reports as PDF
- 🔍 **Clause Explorer**: Interactive modal for detailed clause analysis
- 📈 **Risk Heatmap**: Visual representation of risk distribution across the contract

## Tech Stack

### Frontend
- **React** with Vite
- **JavaScript** (no TypeScript)
- **Tailwind CSS** for styling
- **jsPDF** for PDF export
- **html2canvas** for HTML to image conversion

### Backend
- **Node.js** with Express
- **MongoDB** for data storage
- **JWT** for authentication
- **bcryptjs** for password hashing

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud - MongoDB Atlas)
- npm or yarn

### Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file in the root directory:
```
VITE_API_URL=http://localhost:5000/api
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` (or another port if 5173 is busy)

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/contract-analyzer
JWT_SECRET=your-secret-key-here-change-this
PORT=5000
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

Or for production:
```bash
npm start
```

## Project Structure

```
/
├── src/
│   ├── components/          # React components
│   │   ├── analysis/        # Analysis-related components
│   │   ├── auth/            # Authentication components
│   │   ├── common/          # Common components (Header, etc.)
│   │   ├── export/          # Export functionality
│   │   └── upload/          # File upload components
│   ├── context/             # React Context (Auth, Theme)
│   ├── hooks/               # Custom hooks
│   ├── pages/               # Page components
│   ├── services/            # API service layer
│   ├── styles/              # CSS files
│   ├── utils/               # Utility functions
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Entry point
├── server/
│   ├── routes/              # API routes
│   ├── models/              # MongoDB schemas
│   ├── middleware/          # Express middleware
│   ├── services/            # Business logic
│   └── server.js            # Server entry point
├── index.html               # HTML entry point
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
└── package.json             # Dependencies
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Contract Analysis
- `POST /api/contracts/analyze` - Analyze uploaded contract (file)
- `POST /api/contracts/analyze-text` - Analyze contract text
- `GET /api/contracts/history` - Get user's analysis history
- `GET /api/contracts/:id` - Get specific analysis

## Usage

1. **Sign Up**: Create a new account or login with existing credentials
2. **Upload Contract**: Upload a PDF/text file or paste contract text
3. **View Analysis**: See risk scores, compliance scores, and clause breakdown
4. **Explore Clauses**: Click on individual clauses to see detailed analysis
5. **View Heatmap**: Visual representation of risk distribution
6. **Export Report**: Download analysis as PDF

## Features in Detail

### Risk Scoring
- Contracts are analyzed for various risk factors
- Risk scores range from 0-100
- Compliance scores are calculated inversely

### Risk Levels
- **Low Risk** (0-40): Green - Standard legal language
- **Medium Risk** (40-70): Yellow - Some concerning terms
- **High Risk** (70-100): Red - Significant risks requiring review

### Dark Mode
- Toggle dark/light mode using the theme switch in the header
- Preference is saved in localStorage
- All components support both themes

## Development

### Adding New Features
1. Create components in appropriate folders under `/src/components/`
2. Update routes in `/server/routes/` if needed
3. Update API service in `/src/services/api.js`
4. Test with both dev servers running

### Database Models
- **User**: Stores user account information
- **Analysis**: Stores contract analysis results

## Deployment

### Frontend
- Build: `npm run build`
- Deploy to Vercel, Netlify, or any static host

### Backend
- Deploy to Heroku, Railway, or any Node.js hosting
- Ensure MongoDB is accessible from the backend
- Update `VITE_API_URL` in frontend to match backend URL

## Troubleshooting

### Backend connection issues
- Ensure MongoDB is running
- Check MongoDB URI in `.env`
- Verify JWT_SECRET is set
- Check that backend server is running on port 5000

### Frontend not connecting to backend
- Verify `VITE_API_URL` in `.env` is correct
- Check CORS settings in backend
- Ensure backend is running

### Analysis not working
- Check that the contract text is being sent correctly
- Review backend logs for errors
- Verify authentication token is valid

## Future Enhancements

- Integration with real AI models (OpenAI, Claude, etc.)
- Contract comparison feature
- Advanced filtering and search
- Team collaboration features
- Custom risk assessment templates

## License

MIT

## Support

For issues or questions, please check the documentation or contact support.
