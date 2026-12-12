require('dotenv').config();

const mongoose = require('mongoose');
const app = require('./app');
const { connectDB } = require('./db');

const PORT = process.env.PORT || 3000;

// Validate environment
if (!process.env.MONGODB_URI) {
  console.error('Thiếu MONGODB_URI');
  process.exit(1);
}

if (
  !process.env.JWT_SECRET ||
  process.env.JWT_SECRET.length < 32
) {
  console.error('Thiếu JWT_SECRET hoặc JWT_SECRET quá ngắn');
  process.exit(1);
}

// Start HTTP server independently of database
app.listen(PORT, () => {
  console.log(`API đang chạy tại cổng ${PORT}`);
});

let connecting = false;

// Recover database connection in background
async function ensureDatabase() {
  if (connecting) return;
  if (mongoose.connection.readyState !== 0) return;

  connecting = true;

  try {
    await connectDB(process.env.MONGODB_URI, 5);
  } catch (err) {
    console.error('MongoDB unavailable:', err.name);
    console.warn('API tiếp tục hoạt động ở trạng thái degraded');
  } finally {
    connecting = false;
  }
}

void ensureDatabase();

setInterval(() => {
  void ensureDatabase();
}, 30000);
