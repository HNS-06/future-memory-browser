import express from 'express';
import Memory from '../models/Memory';
import { analyzeEmotion, generateFuturePrediction } from '../services/ai';
import { Server } from 'socket.io'; // for typing, but we'll pass io from index

export const createMemoriesRouter = (io: Server) => {
  const router = express.Router();

  // GET all memories
  router.get('/', async (req, res) => {
    try {
      const memories = await Memory.find().sort({ createdAt: -1 });
      // Map to frontend expectation, rename _id to id if necessary or let frontend handle it
      const mapped = memories.map(m => {
        const obj = m.toObject();
        return {
          ...obj,
          id: obj._id.toString()
        };
      });
      res.json(mapped);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch memories' });
    }
  });

  // POST new memory
  router.post('/', async (req, res) => {
    try {
      // 1. Analyze emotion using AI before saving
      const emotion = await analyzeEmotion(req.body.description || req.body.title);

      const memoryData = {
        ...req.body,
        emotion
      };

      const newMemory = new Memory(memoryData);
      await newMemory.save();
      
      const mappedMemory = {
        ...newMemory.toObject(),
        id: newMemory._id.toString()
      };

      io.emit('memory_added', mappedMemory);
      res.status(201).json(mappedMemory);

      // 2. Trigger potential future prediction asynchronously
      if (mappedMemory.type !== 'future') {
        const pastMemories = await Memory.find({ type: { $ne: 'future' } }).sort({ createdAt: -1 }).limit(5);
        if (pastMemories.length >= 2) {
          // 30% chance to generate a future prediction to not overwhelm
          if (Math.random() < 0.3 || process.env.FORCE_PREDICTION === 'true') {
            generateFuturePrediction(pastMemories).then(async (predictedData) => {
              if (predictedData) {
                const futureMemory = new Memory(predictedData);
                await futureMemory.save();
                const mappedFuture = {
                  ...futureMemory.toObject(),
                  id: futureMemory._id.toString()
                };
                io.emit('memory_added', mappedFuture);
                io.emit('system_log', `AI Synthesized a new possible future trajectory from recent nodes.`);
              }
            });
          }
        }
      }

    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to save memory' });
    }
  });

  return router;
};
