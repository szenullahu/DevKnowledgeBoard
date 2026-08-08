<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { login, logout, getUser } from './services/auth';
import type { AccountInfo } from '@azure/msal-browser';
import NoteForm from './components/NoteForm.vue';
import NoteList from './components/NoteList.vue';

const currentUser = ref<AccountInfo | null>(null);
const noteListRef = ref<InstanceType<typeof NoteList> | null>(null);

const handleLogin = async (): Promise<void> => {
  try {
    await login();
    currentUser.value = getUser();
  } catch (error) {
    console.error('Login fehlgeschlagen:', error);
  }
};

const handleLogout = async (): Promise<void> => {
  await logout();
  currentUser.value = null;
};

const handleNoteCreated = (): void => {
  noteListRef.value?.fetchNotes();
};

onMounted(() => {
  currentUser.value = getUser();
});
</script>

<template>
  <div>
    <nav class="navbar navbar-dark bg-dark mb-4">
      <div class="container d-flex justify-content-between">
        <span class="navbar-brand">Notiz-App</span>
        <div>
          <template v-if="currentUser">
            <span class="text-white me-3">{{ currentUser.name || currentUser.username }}</span>
            <button @click="handleLogout" class="btn btn-outline-light btn-sm">Logout</button>
          </template>
          <template v-else>
            <button @click="handleLogin" class="btn btn-primary btn-sm">Mit Microsoft anmelden</button>
          </template>
        </div>
      </div>
    </nav>

    <div class="container">
      <div v-if="!currentUser" class="alert alert-warning text-center">
        Bitte melde dich an, um deine Notizen zu verwalten.
      </div>
      <main v-else class="row">
        <div class="col-lg-4">
          <NoteForm @noteCreated="handleNoteCreated" />
        </div>
        <div class="col-lg-8">
          <NoteList ref="noteListRef" />
        </div>
      </main>
    </div>
  </div>
</template>