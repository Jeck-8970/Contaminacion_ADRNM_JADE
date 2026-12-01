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
        background: user.avatarColor || '#3b82f6',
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
  currentUser,
  onAddComment,
  onDeleteComment,
  onNavigate,
}) {
  const [text, setText] = useState('');
  const list = comments.filter((c) => c.section === sectionKey);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAddComment(sectionKey, trimmed);
    setText('');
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
          {list.map((c) => (
            <article key={c.id} className="comment-item">
              <div className="comment-top">
                <div className="comment-author">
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
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="comment-meta">{c.createdAt}</span>
                  {currentUser?.role === 'Administrador' ? (
                    <button
                      type="button"
                      className="btn btn-danger-soft btn-sm"
                      onClick={() => onDeleteComment(c.id)}
                    >
                      Eliminar
                    </button>
                  ) : null}
                </div>
              </div>
              <p className="comment-body">{c.text}</p>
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
          ))}
        </div>
      )}
    </div>
  );
}
