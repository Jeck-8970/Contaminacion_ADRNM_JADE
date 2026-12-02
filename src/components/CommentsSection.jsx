import { useState } from 'react';

export function UserAvatar({ user, size = 34 }) {
  if (!user) return null;
  const initials = (user.name || 'U')
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <span
      className="avatar-circle"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: user.avatarColor || '#0e7490',
      }}
    >
      {user.avatarImage ? <img src={user.avatarImage} alt={user.name} /> : initials}
    </span>
  );
}

export function CommentsSection({
  sectionKey,
  placeholderText,
  comments,
  users = [],
  currentUser,
  onAddComment,
  onEditComment,
  onDeleteComment,
  onNavigate,
}) {
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const list = comments.filter((c) => c.section === sectionKey);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAddComment(sectionKey, trimmed);
    setText('');
  };

  const startEditing = (comment) => {
    setEditingId(comment.id);
    setEditText(comment.text);
  };

  const handleSaveEdit = (e, id) => {
    e.preventDefault();
    const trimmed = editText.trim();
    if (!trimmed) return;
    onEditComment?.(id, trimmed);
    setEditingId(null);
    setEditText('');
  };

  return (
    <div className="surface-box" style={{ marginTop: '26px' }}>
      {currentUser ? (
        <form onSubmit={handleSubmit}>
          <div className="form-row-inline">
            <input
              type="text"
              className="input"
              required
              maxLength={320}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={placeholderText}
            />
            <button type="submit" className="btn btn-primary">
              Comentar
            </button>
          </div>
        </form>
      ) : (
        <div className="box-header-row" style={{ marginBottom: 0 }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            <strong>Comentarios (requiere sesión):</strong> {placeholderText}
          </span>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onNavigate('acceso')}
          >
            Iniciar sesión para comentar
          </button>
        </div>
      )}

      {list.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '12px 0 0' }}>
          Aún no hay comentarios en esta sección. ¡Sé el primero en participar!
        </p>
      ) : (
        <div className="comments-list">
          {list.map((c) => {
            const authorUser = users.find((u) => u.id === c.authorId) || {
              name: c.authorName,
              avatarColor: '#0e7490',
              avatarImage: '',
            };
            const canModify =
              currentUser &&
              (currentUser.role === 'Administrador' || currentUser.id === c.authorId);
            const isEditing = editingId === c.id;

            return (
              <article key={c.id} className="comment-item">
                <div className="comment-top">
                  <div className="comment-author">
                    <UserAvatar user={authorUser} size={28} />
                    <span>{c.authorName}</span>
                    <span
                      className={`badge ${
                        c.authorRole === 'Administrador' ? 'badge-Admin' : 'badge-Visitante'
                      }`}
                    >
                      {c.authorRole}
                    </span>
                    {c.authorCommunity ? (
                      <span className="comment-meta">• {c.authorCommunity}</span>
                    ) : null}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span className="comment-meta">
                      {c.createdAt}
                      {c.edited ? ' (editado)' : ''}
                    </span>
                    {canModify && !isEditing ? (
                      <>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => startEditing(c)}
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger-soft btn-sm"
                          onClick={() => onDeleteComment(c.id)}
                        >
                          Borrar
                        </button>
                      </>
                    ) : null}
                  </div>
                </div>

                {isEditing ? (
                  <form onSubmit={(e) => handleSaveEdit(e, c.id)} style={{ marginTop: '8px' }}>
                    <textarea
                      className="textarea"
                      required
                      maxLength={320}
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      style={{ minHeight: '72px', marginBottom: '8px' }}
                    />
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setEditingId(null);
                          setEditText('');
                        }}
                      >
                        Cancelar
                      </button>
                      <button type="submit" className="btn btn-primary btn-sm">
                        Guardar
                      </button>
                    </div>
                  </form>
                ) : (
                  <p className="comment-body">{c.text}</p>
                )}

                {c.adminReply ? (
                  <div
                    style={{
                      marginTop: '8px',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      background: 'var(--bg-purple-tint)',
                      fontSize: '0.86rem',
                      color: 'var(--purple-text)',
                    }}
                  >
                    <strong>Respuesta Admin:</strong> {c.adminReply}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
