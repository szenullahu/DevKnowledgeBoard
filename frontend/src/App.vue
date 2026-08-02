<script setup lang="ts">
import { ref } from 'vue';
import NoteForm from './components/NoteForm.vue';
import NoteList from './components/NoteList.vue';

const noteListRef = ref<InstanceType<typeof NoteList> | null>(null);

const handleNoteCreated = (): void => {
  noteListRef.value?.fetchNotes();
};
</script>

<template>
  <div class="container my-5">
    <header class="mb-4">
      <h1 class="display-5 fw-bold">Notiz-Verwaltung</h1>
    </header>

    <main class="row">
      <div class="col-lg-4">
        <NoteForm @noteCreated="handleNoteCreated" />
      </div>
      <div class="col-lg-8">
        <NoteList ref="noteListRef" />
      </div>
    </main>
  </div>
</template>