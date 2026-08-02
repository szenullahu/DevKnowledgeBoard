<script setup lang="ts">
import { ref } from 'vue';
import { createNote } from '../services/noteService';

const emit = defineEmits<{
  (e: 'noteCreated'): void;
}>();

const title = ref<string>('');
const content = ref<string>('');
const category = ref<string>('');
const isSubmitting = ref<boolean>(false);
const errorMessage = ref<string | null>(null);

const handleSubmit = async (): Promise<void> => {
  if (!title.value || !content.value) return;

  try {
    isSubmitting.value = true;
    errorMessage.value = null;

    await createNote({
      title: title.value,
      content: content.value,
      category: category.value
    });

    title.value = '';
    content.value = '';
    category.value = '';

    emit('noteCreated');
  } catch (error) {
    errorMessage.value = 'Fehler beim Erstellen der Notiz.';
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <div class="card mb-4 shadow-sm">
    <div class="card-body">
      <h2 class="card-title h4 mb-3">Neue Notiz erstellen</h2>

      <div v-if="errorMessage" class="alert alert-danger" role="alert">
        {{ errorMessage }}
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="mb-3">
          <label for="title" class="form-label">Titel</label>
          <input id="title" v-model="title" type="text" class="form-control" required />
        </div>

        <div class="mb-3">
          <label for="category" class="form-label">Kategorie</label>
          <input id="category" v-model="category" type="text" class="form-control" />
        </div>

        <div class="mb-3">
          <label for="content" class="form-label">Inhalt</label>
          <textarea id="content" v-model="content" class="form-control" rows="3" required></textarea>
        </div>

        <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
          {{ isSubmitting ? 'Wird gespeichert...' : 'Notiz speichern' }}
        </button>
      </form>
    </div>
  </div>
</template>