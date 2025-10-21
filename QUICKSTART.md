# Portfolio Generator - Quick Start Guide

## 🚀 Quick Start

### Option 1: Using Startup Scripts (Recommended)

**For Windows:**
```bash
start.bat
```

**For Mac/Linux:**
```bash
chmod +x start.sh
./start.sh
```

### Option 2: Manual Setup

1. **Install Dependencies:**
```bash
npm install
```

2. **Start the Application:**
```bash
# Start both frontend and backend
npm run dev

# OR start them separately:
# Terminal 1 - Frontend
npm start

# Terminal 2 - Backend
npm run server
```

## 📱 Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001
- **API Health Check:** http://localhost:3001/api/health

## 🎯 How to Use

1. **Select Template** - Choose from 2 professional templates
2. **Fill Form** - Complete all sections with your information
3. **Submit** - Create your portfolio
4. **View List** - See your profile in the professionals list
5. **View Portfolio** - Click to see your full portfolio page

## 🔧 Features Included

✅ Template Selection with Preview  
✅ Multi-Section Form (8 sections)  
✅ Professionals List with Search & Filters  
✅ Dynamic Portfolio Pages  
✅ Responsive Design  
✅ API Integration  
✅ Mock Data Fallback  
✅ Interactive UI Elements  

## 📁 Project Structure

```
portfolio-generator/
├── src/components/          # React components
├── src/services/           # API services
├── public/                 # Static assets
├── server.js              # Backend API server
├── package.json           # Dependencies
└── README.md             # Documentation
```

## 🛠️ Troubleshooting

**Port already in use:**
- Change ports in package.json scripts
- Kill existing processes: `npx kill-port 3000 3001`

**Dependencies issues:**
- Delete node_modules and package-lock.json
- Run `npm install` again

**API not working:**
- Check if server.js is running
- Verify port 3001 is available
- App will use mock data as fallback

## 📞 Support

The application includes comprehensive error handling and will work even if the backend API is not running (using mock data).

---

**Ready to create amazing portfolios! 🎨**

