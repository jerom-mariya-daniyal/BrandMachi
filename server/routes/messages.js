import express from 'express';
import Message from '../models/Message.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newMessage = new Message({ name, email, message });
    await newMessage.save();
    res.status(201).json({ success: true, message: 'Message recorded successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to process message' });
  }
});

export default router;
