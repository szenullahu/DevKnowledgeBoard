import { createRouter, createWebHistory } from 'vue-router';
import NoteList from '../components/NoteList.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: NoteList
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;