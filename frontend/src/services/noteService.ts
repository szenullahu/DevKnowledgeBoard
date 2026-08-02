import api from './api';
import type { Note } from '../types/Note';

export const getNotes = async (): Promise<Note[]> => {
  const response = await api.get<Note[]>('/notes');
  return response.data;
};

export const getNote = async (id: number): Promise<Note> => {
  const response = await api.get<Note>(`/notes/${id}`);
  return response.data;
};

export const createNote = async (note: Omit<Note, 'id' | 'createdAt'>): Promise<Note> => {
  const response = await api.post<Note>('/notes', note);
  return response.data;
};

export const updateNote = async (id: number, updatedNote: Note): Promise<boolean> => {
  await api.put(`/notes/${id}`, updatedNote);
  return true;
};

export const deleteNote = async (id: number): Promise<boolean> => {
  await api.delete(`/notes/${id}`);
  return true;
};