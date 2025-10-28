// src/services/f1_exemplo.ts
import { api } from './api';

export interface F1ExemploResponse {
  content: string;
  timestamp: string;
}

export const sendContent = async (content: string): Promise<F1ExemploResponse> => {
  const response = await api.post<F1ExemploResponse>('/api/v1/f1-exemplo/process', {
    content,
  });

  return response.data;
};
