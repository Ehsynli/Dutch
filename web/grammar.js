const grammarKey = 'dutch-grammar-v1';
function grammarItems() {
  try {
    if (localStorage.getItem(grammarKey) === null) localStorage.setItem(grammarKey,JSON.stringify([
      {id:1,number:1,title:'İndiki zaman',content:'Leren\nik leer\njij / hij / zij leert\nwij / jullie / zij leren'}]));
    const rows = JSON.parse(localStorage.getItem(grammarKey)); return Array.isArray(rows) ? rows : [];
  }
  catch { return []; }
}
function grammarPage() {
  const rows = grammarItems();
  return title('Grammar') + '<a class="action" href="#grammar-new">Add grammar</a>' +
    (rows.length ? '<section class="grammar-list">' + rows.map(row => '<a class="card reading-text" href="#grammar-' + row.id + '"><strong>' + row.number + '. ' + escapeHtml(row.title) + '</strong></a>').join('') + '</section>' : '<p>Hələ grammar əlavə edilməyib.</p>');
}
function grammarDetail(row) {
  const editing = row !== null;
  return title(editing ? escapeHtml(row.number + '. ' + row.title) : 'Add grammar') +
    '<a href="#grammar">Grammar</a><form id="grammar-form" class="card" data-id="' + (row?.id ?? '') + '">' +
    '<label for="grammar-title">Başlıq</label><input id="grammar-title" name="title" required maxlength="120" value="' + escapeHtml(row?.title ?? '') + '">' +
    '<label for="grammar-content">Grammar</label><textarea id="grammar-content" name="content" required rows="12">' + escapeHtml(row?.content ?? '') + '</textarea>' +
    '<div><button type="submit">Save</button>' + (editing ? '<button type="button" id="delete-grammar">Delete</button>' : '') + '</div><p role="status" id="grammar-status"></p></form>';
}
function handleGrammarSubmit(event) {
  if (event.target.id !== 'grammar-form') return;
  event.preventDefault();
  const form = event.target, rows = grammarItems(), id = Number(form.dataset.id);
  const title = form.elements.title.value.trim(), content = form.elements.content.value.trim();
  if (!title || !content) return;
  if (id) { const row = rows.find(item => item.id === id); if (!row) return; row.title = title; row.content = content; }
  else rows.push({id:Date.now(),number:Math.max(0,...rows.map(item => item.number || 0)) + 1,title,content});
  try { localStorage.setItem(grammarKey,JSON.stringify(rows)); location.hash = 'grammar'; }
  catch { form.querySelector('[role=status]').textContent = 'Yadda saxlamaq mümkün olmadı.'; }
}
function handleGrammarDelete(event) {
  if (event.target.id !== 'delete-grammar' || !confirm('Bu grammar bölməsini silmək istəyirsən?')) return;
  const id = Number(document.getElementById('grammar-form').dataset.id);
  try { localStorage.setItem(grammarKey,JSON.stringify(grammarItems().filter(row => row.id !== id))); location.hash = 'grammar'; }
  catch { document.getElementById('grammar-status').textContent = 'Silmək mümkün olmadı.'; }
}
