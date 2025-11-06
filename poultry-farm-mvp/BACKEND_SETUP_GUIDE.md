# 🚀 Jadeed Poultry Backend Setup Guide

Complete guide to set up and run the MongoDB Atlas backend for your Jadeed Group poultry website.

## 📋 What's Been Created

### ✅ Backend Structure
```
backend/
├── models/
│   └── Quote.js              # Mongoose schema for quotes/contacts
├── server.js                 # Main Express server
├── config.env               # Environment variables
├── .env                     # Environment file (created from config.env)
├── package.json             # Dependencies and scripts
├── test-api.js              # API testing script
└── README.md                # Backend documentation
```

### ✅ API Endpoints
- `GET /api/health` - Health check
- `POST /api/quote` - Submit quote request
- `POST /api/contact` - Submit contact message
- `GET /api/quotes` - Get all quotes (admin)
- `GET /api/quote/:id` - Get single quote
- `PUT /api/quote/:id/status` - Update quote status

### ✅ Frontend Integration
- Quote form (`/quote`) connected to backend
- Contact form (`/contact`) connected to backend
- Error handling and success messages
- Loading states and form validation

## 🏃‍♂️ Quick Start

### 1. Start Backend Server
```bash
# Navigate to backend directory
cd backend

# Start the server
npm start

# Or for development with auto-restart
npm run dev
```

**Expected Output:**
```
🚀 Server running on port 5000
🌐 Environment: development
📡 API Base URL: http://localhost:5000/api
🔗 Frontend URL: http://localhost:3000
✅ MongoDB Connected: cluster0-shard-00-02.b0trpki.mongodb.net
📊 Database Name: poultryDB
🔗 Mongoose connected to MongoDB Atlas
```

### 2. Start Frontend Server
```bash
# In a new terminal, navigate to project root
cd ..

# Start Next.js development server
npm run dev
```

### 3. Test the Integration
```bash
# In backend directory, run API tests
cd backend
npm test
```

## 🧪 Testing Your Setup

### Method 1: Automated Tests
```bash
cd backend
npm test
```

### Method 2: Manual Testing
1. **Visit Quote Page**: http://localhost:3000/quote
2. **Fill out the form** with test data:
   - Name: John Doe
   - Email: john@example.com
   - Phone: +1234567890
   - Product: Broiler
   - Message: Test message
3. **Submit and verify** success message
4. **Check MongoDB Atlas** dashboard for saved data

### Method 3: Direct API Testing
```bash
# Health check
curl http://localhost:5000/api/health

# Submit quote
curl -X POST http://localhost:5000/api/quote \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "email": "test@example.com",
    "phone": "+1234567890",
    "message": "Test quote request"
  }'
```

## 🗄️ MongoDB Atlas Configuration

### Connection Details
- **URI**: `mongodb+srv://zulalsaleem_db_user:pakistan791@cluster0.b0trpki.mongodb.net/poultryDB`
- **Database**: `poultryDB`
- **Collection**: `quotes`

### Data Schema
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  message: String,
  date: Date,
  companyName: String (optional),
  productType: String (broiler|eggs|feed|hatchery|contact|other),
  quantity: String (optional),
  status: String (pending|contacted|quoted|closed),
  ipAddress: String,
  userAgent: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔧 Troubleshooting

### Backend Won't Start
```bash
# Check if port 5000 is in use
netstat -an | findstr :5000

# Kill process if needed (Windows)
taskkill /F /PID <process_id>

# Or use different port
# Edit config.env: PORT=5001
```

### MongoDB Connection Issues
1. **Check internet connection**
2. **Verify credentials** in config.env
3. **Whitelist IP address** in MongoDB Atlas
4. **Check firewall settings**

### CORS Errors
1. **Verify frontend URL** in config.env
2. **Check both servers are running**:
   - Backend: http://localhost:5000
   - Frontend: http://localhost:3000

### Form Submission Fails
1. **Check browser console** for errors
2. **Verify backend is running** (visit http://localhost:5000/api/health)
3. **Test API directly** using curl or Postman
4. **Check network tab** in browser dev tools

## 📊 Monitoring & Administration

### View Submitted Data
```bash
# Get all quotes
curl http://localhost:5000/api/quotes

# Get specific quote
curl http://localhost:5000/api/quote/<quote_id>

# Update quote status
curl -X PUT http://localhost:5000/api/quote/<quote_id>/status \
  -H "Content-Type: application/json" \
  -d '{"status": "contacted"}'
```

### MongoDB Atlas Dashboard
1. Login to [MongoDB Atlas](https://cloud.mongodb.com)
2. Navigate to your cluster
3. Click "Browse Collections"
4. View `poultryDB` → `quotes` collection

## 🔒 Security Features

- ✅ **Helmet.js** - Security headers
- ✅ **Rate Limiting** - 100 requests/15min per IP
- ✅ **CORS** - Configured for frontend domain
- ✅ **Input Validation** - Mongoose schema validation
- ✅ **Data Sanitization** - HTML tag removal
- ✅ **Error Handling** - Comprehensive error responses

## 🚀 Production Deployment

### Environment Variables
```env
NODE_ENV=production
MONGO_URI=mongodb+srv://...
PORT=5000
FRONTEND_URL=https://yourdomain.com
```

### Recommended Setup
1. **Process Manager**: PM2
2. **Reverse Proxy**: Nginx
3. **SSL Certificate**: Let's Encrypt
4. **Monitoring**: MongoDB Atlas monitoring
5. **Backup**: Automated MongoDB backups

## 📞 Support

### Common Commands
```bash
# Backend commands (in /backend directory)
npm start          # Start production server
npm run dev        # Start development server
npm test           # Run API tests

# Frontend commands (in project root)
npm run dev        # Start Next.js dev server
npm run build      # Build for production
npm start          # Start production server
```

### Log Messages
- ✅ `MongoDB Connected` - Database connection successful
- 📝 `New quote saved` - Quote submitted successfully
- 📧 `New contact message saved` - Contact form submitted
- ❌ `MongoDB Connection Error` - Database connection failed
- 🚨 `Unhandled Error` - Server error occurred

## 🎉 Success Indicators

Your setup is working correctly when you see:

1. **Backend logs show**:
   - ✅ MongoDB Connected
   - 🚀 Server running on port 5000

2. **Frontend forms**:
   - Submit without errors
   - Show success messages
   - Reset after submission

3. **MongoDB Atlas**:
   - Shows new documents in `quotes` collection
   - Data matches form submissions

4. **API tests**:
   - All tests pass (7/7)
   - 100% success rate

## 📈 Next Steps

1. **Customize email notifications** for new submissions
2. **Add admin dashboard** for managing quotes
3. **Implement authentication** for admin features
4. **Set up automated backups**
5. **Configure production deployment**

---

🎯 **Your Jadeed Poultry website is now fully connected to MongoDB Atlas!**

Both the Quote and Contact forms will save data directly to your database, and you can monitor submissions through the MongoDB Atlas dashboard.
