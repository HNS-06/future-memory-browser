import axios from 'axios';
import { io } from 'socket.io-client';
import { Memory } from '../types';

const API_URL = 'http://localhost:4000/api';

export const socket = io('http://localhost:4000');

export const api = {
  async getMemories(): Promise<Memory[]> {
    const res = await axios.get(`${API_URL}/memories`);
    return res.data;
  },
  
  async addMemory(memoryData: Partial<Memory>): Promise<Memory> {
    const res = await axios.post(`${API_URL}/memories`, memoryData);
    return res.data;
  }
};
