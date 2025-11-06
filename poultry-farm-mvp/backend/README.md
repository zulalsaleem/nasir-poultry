# Jadeed Poultry Backend API

Backend API for Jadeed Group of Companies poultry website with MongoDB Atlas integration.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account
- npm or yarn

### Installation

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   - Copy `config.env` to `.env`
   - Update environment variables if needed:
   ```bash
   cp config.env .env
   ```

4. **Start the server:**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## 📡 API Endpoints

### Base URL: `http://localhost:5000/api`

### 🔍 Health Check
```http
GET /api/health
```
**Response:**
```json
{
  "success": true,
  "message": "Jadeed Poultry API is running",
  "timestamp": "2023-10-24T10:30:00.000Z",
  "environment": "development"
}
```

### 📝 Submit Quote Request
```http
POST /api/quote
```
**Request Body:**
```json
{
  "fullName": "John Doe",
  "companyName": "ABC Trading Co.",
  "email": "john@example.com",
  "phone": "+1234567890",
  "productType": "broiler",
  "quantity": "1000 birds",
  "message": "Looking for premium broiler chickens for export."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Quote request submitted successfully! We will contact you within 24 hours.",
  "data": {
    "id": "653f8a2b1c9d440000a1b2c3",
    "name": "John Doe",
    "email": "john@example.com",
    "productType": "broiler",
    "status": "pending",
    "submittedAt": "2023-10-24T10:30:00.000Z"
  }
}
```

### 📋 Get All Quotes (Admin)
```http
GET /api/quotes?page=1&limit=10&status=pending
```

### 📄 Get Single Quote
```http
GET /api/quote/:id
```

### 🔄 Update Quote Status
```http
PUT /api/quote/:id/status
```
**Request Body:**
```json
{
  "status": "contacted"
}
```

## 🗄️ Database Schema

### Quote Model
```javascript
{
  name: String (required, max 100 chars),
  email: String (required, valid email),
  phone: String (required, valid phone),
  message: String (required, max 1000 chars),
  date: Date (default: now),
  companyName: String (optional, max 200 chars),
  productType: Enum ['broiler', 'eggs', 'feed', 'hatchery', 'other'],
  quantity: String (optional, max 100 chars),
  status: Enum ['pending', 'contacted', 'quoted', 'closed'],
  ipAddress: String,
  userAgent: String,
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## 🔒 Security Features

- **Helmet.js**: Security headers
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **CORS**: Configured for frontend domain
- **Input Validation**: Mongoose schema validation
- **Data Sanitization**: HTML tag removal
- **Error Handling**: Comprehensive error responses

## 🌍 Environment Variables

```env
# MongoDB Atlas Connection
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
FRONTEND_URL=http://localhost:3000

# API Configuration
API_VERSION=v1
```

## 📊 MongoDB Collections

- **quotes**: Stores all quote requests
- Indexes on: email, date, status for performance

## 🛠️ Development

### Available Scripts
- `npm start`: Start production server
- `npm run dev`: Start development server with nodemon
- `npm test`: Run tests (placeholder)

### Project Structure
```
backend/
├── models/
│   └── Quote.js          # Mongoose schema
├── config.env            # Environment variables
├── server.js             # Main server file
├── package.json          # Dependencies
└── README.md            # Documentation
```

## 🔧 Troubleshooting

### Common Issues

1. **MongoDB Connection Failed:**
   - Check internet connection
   - Verify MongoDB Atlas credentials
   - Ensure IP address is whitelisted in Atlas

2. **CORS Errors:**
   - Update `FRONTEND_URL` in config.env
   - Check frontend is running on correct port

3. **Port Already in Use:**
   - Change `PORT` in config.env
   - Kill existing process: `lsof -ti:5000 | xargs kill -9`

### Logs
- ✅ Success messages in green
- ❌ Error messages in red
- 📝 Info messages for quote submissions
- 🔗 Connection status updates

## 📈 Production Deployment

1. Set `NODE_ENV=production`
2. Use process manager (PM2)
3. Set up reverse proxy (Nginx)
4. Enable SSL/HTTPS
5. Configure MongoDB Atlas production cluster
6. Set up monitoring and logging

## 🤝 Support

For technical support or questions:
- Email: tech@jadeedgroup.com
- Documentation: [API Docs](http://localhost:5000/api/health)
