require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB 연결
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/todo";

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('연결 성공');
    
    // 서버 시작
    app.listen(PORT, () => {
      console.log(`서버가 포트 ${PORT}에서 실행 중입니다.`);
    });
  })
  .catch((err) => {
    console.error('MongoDB 연결 실패:', err.message);
  });

// 미들웨어
app.use(cors());
app.use(express.json());

// 라우터
const todoRoutes = require('./routers/todoRoutes');
app.use('/todos', todoRoutes);

// 기본 라우트
app.get('/', (req, res) => {
  res.json({ message: 'Todo API 서버' });
});
