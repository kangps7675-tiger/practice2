const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// 할 일 전체 조회
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: '서버 오류', error: err.message });
  }
});

// 할 일 생성
router.post('/', async (req, res) => {
  try {
    const { title } = req.body;
    
    if (!title) {
      return res.status(400).json({ message: 'title은 필수입니다.' });
    }
    
    const todo = new Todo({ title });
    await todo.save();
    
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ message: '서버 오류', error: err.message });
  }
});

// 할 일 수정
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;
    
    if (!title) {
      return res.status(400).json({ message: 'title은 필수입니다.' });
    }
    
    const todo = await Todo.findByIdAndUpdate(
      id,
      { title },
      { new: true }
    );
    
    if (!todo) {
      return res.status(404).json({ message: '할 일을 찾을 수 없습니다.' });
    }
    
    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: '서버 오류', error: err.message });
  }
});

// 할 일 삭제
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const todo = await Todo.findByIdAndDelete(id);
    
    if (!todo) {
      return res.status(404).json({ message: '할 일을 찾을 수 없습니다.' });
    }
    
    res.json({ message: '삭제되었습니다.' });
  } catch (err) {
    res.status(500).json({ message: '서버 오류', error: err.message });
  }
});

module.exports = router;
