const API_URL = 'http://localhost:8000';

let editingId = null;

// ── DOM refs ──────────────────────────────────────────────
const form       = document.getElementById('note-form');
const titleInput = document.getElementById('title');
const contentInput = document.getElementById('content');
const saveBtn    = document.getElementById('save-btn');
const cancelBtn  = document.getElementById('cancel-btn');
const notesList  = document.getElementById('notes-list');

// ── Helpers ───────────────────────────────────────────────
function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

// ── API calls ─────────────────────────────────────────────
async function loadNotes() {
  try {
    const res = await fetch(`${API_URL}/notes`);
    if (!res.ok) throw new Error('Failed to load notes');
    const notes = await res.json();
    renderNotes(notes);
  } catch (err) {
    notesList.innerHTML = `<p class="empty-state">⚠️ Could not connect to the server.</p>`;
    console.error(err);
  }
}

async function createNote(title, content) {
  const res = await fetch(`${API_URL}/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content }),
  });
  if (!res.ok) throw new Error('Failed to create note');
  return res.json();
}

async function updateNote(id, title, content) {
  const res = await fetch(`${API_URL}/notes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content }),
  });
  if (!res.ok) throw new Error('Failed to update note');
  return res.json();
}

async function deleteNote(id) {
  const res = await fetch(`${API_URL}/notes/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete note');
}

// ── Render ────────────────────────────────────────────────
function renderNotes(notes) {
  if (notes.length === 0) {
    notesList.innerHTML = '<p class="empty-state">No notes yet. Create your first one! ✨</p>';
    return;
  }

  notesList.innerHTML = notes.map(note => `
    <div class="note-card" data-id="${note.id}">
      <h2>${escapeHtml(note.title)}</h2>
      <p>${escapeHtml(note.content)}</p>
      <div class="note-meta">🕒 ${formatDate(note.created_at)}</div>
      <div class="note-actions">
        <button class="btn-edit" onclick="editNote(${note.id}, ${JSON.stringify(escapeHtml(note.title))}, ${JSON.stringify(escapeHtml(note.content))})">Edit</button>
        <button class="btn-delete" onclick="confirmDelete(${note.id})">Delete</button>
      </div>
    </div>
  `).join('');
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ── Edit mode ─────────────────────────────────────────────
function editNote(id, title, content) {
  editingId = id;
  titleInput.value = title;
  contentInput.value = content;
  saveBtn.textContent = 'Update';
  cancelBtn.classList.remove('hidden');
  titleInput.focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelEdit() {
  editingId = null;
  form.reset();
  saveBtn.textContent = 'Save';
  cancelBtn.classList.add('hidden');
}

// ── Delete with confirmation ───────────────────────────────
async function confirmDelete(id) {
  if (!confirm('Delete this note?')) return;
  try {
    await deleteNote(id);
    await loadNotes();
  } catch (err) {
    alert('Error deleting note.');
    console.error(err);
  }
}

// ── Form submit ───────────────────────────────────────────
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title   = titleInput.value.trim();
  const content = contentInput.value.trim();
  if (!title || !content) return;

  try {
    if (editingId !== null) {
      await updateNote(editingId, title, content);
      cancelEdit();
    } else {
      await createNote(title, content);
      form.reset();
    }
    await loadNotes();
  } catch (err) {
    alert('Error saving note.');
    console.error(err);
  }
});

cancelBtn.addEventListener('click', cancelEdit);

// ── Init ──────────────────────────────────────────────────
loadNotes();
