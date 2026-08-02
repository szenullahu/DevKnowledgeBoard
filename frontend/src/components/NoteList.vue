<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { getNotes, deleteNote, updateNote } from '../services/noteService';
import type { Note } from '../types/Note';

const notes = ref<Note[]>([]);
const isLoading = ref<boolean>(true);
const errorMessage = ref<string | null>(null);

const searchQuery = ref<string>('');
const selectedCategory = ref<string>('');

const editingNoteId = ref<number | null>(null);
const editTitle = ref<string>('');
const editContent = ref<string>('');
const editCategory = ref<string>('');

const fetchNotes = async (): Promise<void> => {
  try {
    isLoading.value = true;
    errorMessage.value = null;
    notes.value = await getNotes();
  } catch (error) {
    errorMessage.value = 'Fehler beim Laden der Notizen.';
  } finally {
    isLoading.value = false;
  }
};

const categories = computed<string[]>(() => {
  const cats = notes.value.map((n) => n.category).filter(Boolean);
  return Array.from(new Set(cats));
});

const filteredNotes = computed<Note[]>(() => {
  return notes.value.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesCategory =
      selectedCategory.value === '' || note.category === selectedCategory.value;
    return matchesSearch && matchesCategory;
  });
});

const handleDelete = async (id: number): Promise<void> => {
  try {
    await deleteNote(id);
    await fetchNotes();
  } catch (error) {
    errorMessage.value = 'Fehler beim Löschen der Notiz.';
  }
};

const startEdit = (note: Note): void => {
  editingNoteId.value = note.id;
  editTitle.value = note.title;
  editContent.value = note.content;
  editCategory.value = note.category;
};

const cancelEdit = (): void => {
  editingNoteId.value = null;
};

const handleUpdate = async (note: Note): Promise<void> => {
  try {
    await updateNote(note.id, {
      ...note,
      title: editTitle.value,
      content: editContent.value,
      category: editCategory.value
    });
    editingNoteId.value = null;
    await fetchNotes();
  } catch (error) {
    errorMessage.value = 'Fehler beim Aktualisieren der Notiz.';
  }
};

onMounted(() => {
  fetchNotes();
});

defineExpose({
  fetchNotes
});
</script>

<template>
  <section>
    <div class="row g-2 mb-4">
      <div class="col-md-7">
        <input
          v-model="searchQuery"
          type="text"
          class="form-control"
          placeholder="Notizen durchsuchen..."
        />
      </div>
      <div class="col-md-5">
        <select v-model="selectedCategory" class="form-select">
          <option value="">Alle Kategorien</option>
          <option v-for="cat in categories" :key="cat" :value="cat">
            {{ cat }}
          </option>
        </select>
      </div>
    </div>

    <div v-if="isLoading" class="d-flex justify-content-center my-4">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Laden...</span>
      </div>
    </div>

    <div v-else-if="errorMessage" class="alert alert-danger" role="alert">
      {{ errorMessage }}
    </div>

    <div v-else-if="filteredNotes.length === 0" class="alert alert-info" role="alert">
      Keine Notizen gefunden.
    </div>

    <div v-else class="row g-3">
      <div v-for="note in filteredNotes" :key="note.id" class="col-md-6">
        <div class="card h-100 shadow-sm">
          <div class="card-body d-flex flex-column">
            <template v-if="editingNoteId === note.id">
              <div class="mb-2">
                <input v-model="editTitle" type="text" class="form-control form-control-sm mb-2" />
                <input v-model="editCategory" type="text" class="form-control form-control-sm mb-2" />
                <textarea v-model="editContent" class="form-control form-control-sm mb-2" rows="3"></textarea>
              </div>
              <div class="d-flex gap-2 mt-auto">
                <button @click="handleUpdate(note)" class="btn btn-success btn-sm flex-grow-1">
                  Speichern
                </button>
                <button @click="cancelEdit" class="btn btn-secondary btn-sm flex-grow-1">
                  Abbrechen
                </button>
              </div>
            </template>
            <template v-else>
              <h3 class="card-title h5">{{ note.title }}</h3>
              <h4 v-if="note.category" class="card-subtitle mb-2 text-muted h6">
                {{ note.category }}
              </h4>
              <p class="card-text flex-grow-1">{{ note.content }}</p>
              <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
                <small class="text-muted">
                  {{ new Date(note.createdAt).toLocaleDateString() }}
                </small>
                <div class="btn-group">
                  <button @click="startEdit(note)" class="btn btn-outline-primary btn-sm">
                    Bearbeiten
                  </button>
                  <button @click="handleDelete(note.id)" class="btn btn-outline-danger btn-sm">
                    Löschen
                  </button>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>