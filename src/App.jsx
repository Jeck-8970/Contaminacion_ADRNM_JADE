import { useEffect, useRef, useState } from 'react';
import { AdminPanel, UserDetailModalContent } from './components/AdminPanel';
import { AnimeCursor } from './components/AnimeCursor';
import { UserAvatar } from './components/CommentsSection';
import { PledgeModal, TriviaModal, TrueFalseModal } from './components/DynamicsModals';
import {
  ContaminantesView,
  DenunciarView,
  DinamicasView,
  EncuestaView,
  InicioView,
  LoginView,
  MitosView,
  NivelesView,
  PamaView,
  PerfilView,
  RegisterModalForm,
} from './components/PublicViews';
import { AVATAR_COLORS, loadAppState, STORAGE_KEY, todayLabel } from './data/defaultState';

const PUBLIC_NAV = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'pama', label: 'PAMA' },
  { id: 'niveles', label: 'Niveles' },
  { id: 'contaminantes', label: 'Contaminantes' },
  { id: 'mitos', label: 'Mitos' },
  { id: 'dinamicas', label: 'Dinámicas' },
  { id: 'encuesta', label: 'Encuesta' },
  { id: 'denunciar', label: 'Denunciar' },
];

const ADMIN_TABS = [
  { id: 'contenido', label: 'Contenido' },
  { id: 'usuarios', label: 'Usuarios' },
  { id: 'denuncias', label: 'Denuncias' },
  { id: 'encuesta', label: 'Encuesta' },
  { id: 'dinamicas', label: 'Dinámicas' },
];

export default function App() {
  const [state, setState] = useState(() => loadAppState());
  const [activeView, setActiveView] = useState('home');
  const [activeSection, setActiveSection] = useState('inicio');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [adminTab, setAdminTab] = useState('usuarios');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [reportPrefillLocation, setReportPrefillLocation] = useState('');
  const [cursorFeedback, setCursorFeedback] = useState(null);
  const cursorTimerRef = useRef(null);

  const triggerCursorFeedback = (fb) => {
    if (cursorTimerRef.current) clearTimeout(cursorTimerRef.current);
    setCursorFeedback(fb);
    cursorTimerRef.current = setTimeout(() => {
      setCursorFeedback(null);
    }, 2600);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in prototype mode
    }
  }, [state]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (activeView !== 'home') return;
    const sectionIds = PUBLIC_NAV.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeView]);

  const currentUser = state.users.find((u) => u.id === state.currentUserId) || null;
  const totalReportsCount =
    (Number(state.siteContent.hero.reportsBaseCount) || 0) + state.reports.length;

  const showToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const navigateTo = (view) => {
    setMobileMenuOpen(false);
    if (view === 'admin') {
      if (!currentUser || currentUser.role !== 'Administrador') {
        showToast('Solo el Administrador puede acceder al Panel Admin.', 'error');
        setActiveView('acceso');
      } else {
        setActiveView('admin');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (view === 'acceso') {
      setActiveView('acceso');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (view === 'perfil') {
      setActiveView(currentUser ? 'perfil' : 'acceso');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // One-page smooth scroll to section
    setActiveView('home');
    setActiveSection(view);
    setTimeout(() => {
      if (view === 'inicio') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(view)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const handleAddComment = (section, text) => {
    if (!currentUser) return showToast('Debes iniciar sesión para comentar.', 'error');
    setState((prev) => ({
      ...prev,
      comments: [
        {
          id: `cm-${Date.now()}`,
          section,
          authorId: currentUser.id,
          authorName: currentUser.name,
          authorCommunity: currentUser.community,
          authorRole: currentUser.role,
          text,
          createdAt: todayLabel(),
          adminReply: '',
        },
        ...prev.comments,
      ],
    }));
    showToast('Comentario publicado.', 'success');
  };

  const handleEditComment = (id, newText) => {
    setState((prev) => ({
      ...prev,
      comments: prev.comments.map((c) =>
        c.id === id ? { ...c, text: newText, edited: true } : c
      ),
    }));
    showToast('Comentario actualizado.', 'success');
  };

  const handleDeleteComment = (id) => {
    setState((prev) => ({ ...prev, comments: prev.comments.filter((c) => c.id !== id) }));
    showToast('Comentario eliminado.');
  };

  const handlePublishExperience = (community, text) => {
    if (!currentUser) return showToast('Debes iniciar sesión para contar tu experiencia.', 'error');
    setState((prev) => ({
      ...prev,
      experiences: [
        {
          id: `exp-${Date.now()}`,
          authorId: currentUser.id,
          authorName: currentUser.name,
          community: community || currentUser.community || 'Comunidad del Nanay',
          text,
          createdAt: todayLabel(),
        },
        ...prev.experiences,
      ],
      users: prev.users.map((u) =>
        u.id === currentUser.id ? { ...u, points: (u.points || 0) + 10 } : u
      ),
    }));
    showToast('¡Experiencia publicada! (+10 pts)', 'success');
  };

  const handleDeleteExperience = (id) => {
    setState((prev) => ({ ...prev, experiences: prev.experiences.filter((x) => x.id !== id) }));
    showToast('Experiencia retirada.');
  };

  const handleSubmitSurvey = (answers) => {
    setState((prev) => ({
      ...prev,
      siteContent: {
        ...prev.siteContent,
        hero: {
          ...prev.siteContent.hero,
          participantsCount: prev.siteContent.hero.participantsCount + 1,
        },
        surveyQuestions: prev.siteContent.surveyQuestions.map((q) => {
          const ans = answers[q.id];
          if (!ans) return q;
          return { ...q, counts: { ...q.counts, [ans]: (q.counts[ans] || 0) + 1 } };
        }),
      },
    }));
    showToast('¡Gracias! Tus respuestas se han registrado.', 'success');
  };

  const handleSubmitReport = ({ type, location, description, media }) => {
    const code = `NV-2026-${String(totalReportsCount + 1).padStart(4, '0')}`;
    setState((prev) => ({
      ...prev,
      reports: [
        {
          id: `rep-${Date.now()}`,
          code,
          type,
          location,
          description,
          mediaDataUrl: media.dataUrl || '',
          mediaType: media.type || '',
          createdAt: todayLabel(),
          status: 'Pendiente',
          adminNote: '',
        },
        ...prev.reports,
      ],
    }));
    setModal({
      title: 'Denuncia anónima enviada',
      content: (
        <div>
          <p>
            Tu reporte fue recibido de forma <strong>100% anónima</strong> (sin guardar tu nombre
            ni tu IP).
          </p>
          <p>
            Código de referencia: <span className="badge badge-Visitante">{code}</span>
          </p>
          <button type="button" className="btn btn-primary" onClick={() => setModal(null)}>
            Entendido
          </button>
        </div>
      ),
    });
  };

  const handleLogin = (email, password, desiredRole) => {
    const cleanEmail = email.trim().toLowerCase();
    if (state.blockedEmails.includes(cleanEmail)) {
      return showToast('Esta cuenta fue eliminada por riesgo.', 'error');
    }
    const found = state.users.find(
      (u) => u.email.toLowerCase() === cleanEmail && u.password === password
    );
    if (!found) {
      return showToast('Correo o contraseña incorrectos.', 'error');
    }
    if (found.role !== desiredRole) {
      return showToast(
        `Esta cuenta tiene rol ${found.role}. Usa el botón "Entrar como ${found.role}".`,
        'error'
      );
    }
    setState((prev) => ({ ...prev, currentUserId: found.id }));
    showToast(`Sesión iniciada como ${found.name} (${found.role}).`, 'success');
    if (found.role === 'Administrador') {
      setAdminTab('usuarios');
      navigateTo('admin');
    } else {
      setActiveView('perfil');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLogout = () => {
    setState((prev) => ({ ...prev, currentUserId: null }));
    showToast('Sesión cerrada.');
    navigateTo('inicio');
  };

  const handleUpdateProfile = (patch) => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, ...patch } : u)),
      comments: prev.comments.map((c) =>
        c.authorId === currentUser.id
          ? {
              ...c,
              authorName: patch.name ?? c.authorName,
              authorCommunity: patch.community ?? c.authorCommunity,
            }
          : c
      ),
      experiences: prev.experiences.map((x) =>
        x.authorId === currentUser.id ? { ...x, authorName: patch.name ?? x.authorName } : x
      ),
    }));
    showToast('Perfil actualizado correctamente.', 'success');
  };

  const openRegisterModal = () => {
    setModal({
      title: 'Crear cuenta de Visitante',
      content: (
        <RegisterModalForm
          onShowToast={showToast}
          onSubmit={({ name, community, email, password, avatarImage }) => {
            if (state.blockedEmails.includes(email)) {
              return showToast(
                'Esta cuenta fue eliminada por riesgo y no puede volver a registrarse.',
                'error'
              );
            }
            if (state.users.some((u) => u.email.toLowerCase() === email)) {
              return showToast('Ya existe un usuario con ese correo.', 'error');
            }
            const newUser = {
              id: `u-${Date.now()}`,
              name,
              email,
              password,
              role: 'Visitante',
              community,
              status: 'Activo',
              riskReason: '',
              avatarColor: AVATAR_COLORS[state.users.length % AVATAR_COLORS.length],
              avatarImage: avatarImage || '',
              points: 0,
              pledges: [],
            };
            setState((prev) => ({
              ...prev,
              users: [...prev.users, newUser],
              currentUserId: newUser.id,
              siteContent: {
                ...prev.siteContent,
                hero: {
                  ...prev.siteContent.hero,
                  participantsCount: prev.siteContent.hero.participantsCount + 1,
                },
              },
            }));
            setModal(null);
            setActiveView('perfil');
            showToast(`¡Bienvenido, ${newUser.name}!`, 'success');
          }}
        />
      ),
    });
  };

  const handleOpenDynamic = (kind) => {
    if (!currentUser) {
      setModal({
        title: 'Inicia sesión para participar',
        content: (
          <div>
            <p>
              Para guardar tus puntos y registrar tu participación en esta dinámica, inicia sesión
              como Visitante.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setModal(null);
                  navigateTo('acceso');
                }}
              >
                Ir a Iniciar sesión
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setModal(null)}>
                Cerrar
              </button>
            </div>
          </div>
        ),
      });
      return;
    }

    const addPoints = (pts) => {
      if (!pts) return;
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === currentUser.id ? { ...u, points: (u.points || 0) + pts } : u
        ),
      }));
    };

    if (kind === 'trivia') {
      setModal({
        title: 'Trivia sobre el río Nanay',
        content: (
          <TriviaModal
            questions={state.siteContent.trivia}
            currentPoints={currentUser.points || 0}
            onComplete={addPoints}
            onClose={() => setModal(null)}
            onCursorFeedback={triggerCursorFeedback}
          />
        ),
      });
    } else if (kind === 'tf') {
      setModal({
        title: 'Verdadero o falso',
        content: (
          <TrueFalseModal
            items={state.siteContent.trueFalse}
            currentPoints={currentUser.points || 0}
            onComplete={addPoints}
            onClose={() => setModal(null)}
            onCursorFeedback={triggerCursorFeedback}
          />
        ),
      });
    } else if (kind === 'pledge') {
      setModal({
        title: 'Compromiso verde por el río Nanay',
        content: (
          <PledgeModal
            commitments={state.siteContent.commitments}
            userPledges={currentUser.pledges || []}
            onSave={(selected) => {
              const prevSet = new Set(currentUser.pledges || []);
              let newlyAdded = 0;
              const nextCommitments = state.siteContent.commitments.map((c) => {
                const hasNow = selected.includes(c.id);
                const hadBefore = prevSet.has(c.id);
                if (hasNow && !hadBefore) {
                  newlyAdded += 1;
                  return { ...c, count: c.count + 1 };
                }
                if (!hasNow && hadBefore) {
                  return { ...c, count: Math.max(0, c.count - 1) };
                }
                return c;
              });
              setState((prev) => ({
                ...prev,
                siteContent: { ...prev.siteContent, commitments: nextCommitments },
                users: prev.users.map((u) =>
                  u.id === currentUser.id
                    ? { ...u, pledges: selected, points: (u.points || 0) + newlyAdded * 15 }
                    : u
                ),
              }));
              setModal(null);
              showToast('¡Compromiso verde guardado!', 'success');
            }}
          />
        ),
      });
    }
  };

  const handleDeleteRiskUser = (userId) => {
    const target = state.users.find((u) => u.id === userId);
    if (!target) return;
    if (target.status !== 'En riesgo') {
      return showToast('Solo se pueden eliminar usuarios marcados en riesgo.', 'error');
    }
    setState((prev) => ({
      ...prev,
      blockedEmails: [...prev.blockedEmails, target.email.toLowerCase()],
      users: prev.users.filter((u) => u.id !== userId),
    }));
    setModal(null);
    showToast(`Usuario "${target.name}" eliminado por riesgo.`, 'success');
  };

  const handleToggleRisk = (userId, reason) => {
    const target = state.users.find((u) => u.id === userId);
    if (!target) return;
    const nextStatus = target.status === 'En riesgo' ? 'Activo' : 'En riesgo';
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId
          ? {
              ...u,
              status: nextStatus,
              riskReason:
                nextStatus === 'En riesgo'
                  ? reason.trim() || 'Marcado como usuario de riesgo por el Administrador.'
                  : '',
            }
          : u
      ),
    }));
    setModal(null);
    showToast(`Estado actualizado a ${nextStatus}.`, 'success');
  };

  const handleOpenUserModal = (user) => {
    setModal({
      title: `Detalle de usuario: ${user.name}`,
      content: (
        <UserDetailModalContent
          user={user}
          commentsCount={state.comments.filter((c) => c.authorId === user.id).length}
          experiencesCount={state.experiences.filter((e) => e.authorId === user.id).length}
          onToggleRisk={handleToggleRisk}
          onDeleteRiskUser={handleDeleteRiskUser}
        />
      ),
    });
  };

  return (
    <div className="app-shell">
      {activeView !== 'admin' ? (
        <header className="site-header">
          <div className="header-inner">
            <nav className="nav-pill" aria-label="Navegación principal">
              <a
                href="#inicio"
                className="brand-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('inicio');
                }}
              >
                <span className="brand-logo-wrap">
                  <img
                    src="/assets/logo-nanay.jpg"
                    alt="Logo SOS Río Nanay"
                    className="brand-logo-img"
                  />
                </span>
                <span>Nanay Vivo</span>
              </a>
              <span className="nav-divider" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                className="menu-toggle"
                aria-label="Abrir menú"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
              <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
                {PUBLIC_NAV.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`nav-item ${
                        activeView === 'home' && activeSection === item.id ? 'active' : ''
                      }`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(item.id);
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="header-actions">
              {!currentUser ? (
                <button
                  type="button"
                  className="btn btn-primary btn-auth"
                  onClick={() => navigateTo('acceso')}
                >
                  Iniciar sesión
                </button>
              ) : (
                <>
                  {currentUser.role === 'Administrador' ? (
                    <button
                      type="button"
                      className="btn btn-purple btn-sm"
                      onClick={() => navigateTo('admin')}
                    >
                      Panel Admin
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="user-nav-chip"
                    title="Editar mi perfil"
                    onClick={() => navigateTo('perfil')}
                  >
                    <UserAvatar user={currentUser} size={32} />
                    <span className="user-chip-info">
                      <span className="user-chip-name">{currentUser.name}</span>
                      <span className="user-chip-role">Mi perfil • {currentUser.role}</span>
                    </span>
                  </button>
                </>
              )}
            </div>
          </div>
        </header>
      ) : (
        <header className="site-header">
          <div className="header-inner">
            <nav className="nav-pill admin-nav-pill" aria-label="Navegación de administración">
              <span className="brand-link admin-brand">
                <span className="brand-dot admin-dot" aria-hidden="true" />
                <span>Panel Admin</span>
              </span>
              <span className="nav-divider" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                className="menu-toggle"
                aria-label="Abrir menú admin"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
              <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
                {ADMIN_TABS.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      className={`nav-item ${adminTab === t.id ? 'active' : ''}`}
                      onClick={() => {
                        setAdminTab(t.id);
                        setMobileMenuOpen(false);
                      }}
                    >
                      {t.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    className="nav-item admin-exit-btn"
                    onClick={() => navigateTo('inicio')}
                  >
                    Ver sitio
                  </button>
                </li>
                <li>
                  <button type="button" className="nav-item admin-logout-btn" onClick={handleLogout}>
                    Salir
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </header>
      )}

      <main className={activeView === 'home' ? 'main-full' : 'main-container'}>
        {activeView === 'home' ? (
          <div className="onepage-flow">
            <InicioView
              hero={state.siteContent.hero}
              mercuryPoints={state.siteContent.mercuryPoints}
              reports={state.reports}
              totalReportsCount={totalReportsCount}
              onNavigate={navigateTo}
              onReportZone={(zoneName) => {
                setReportPrefillLocation(zoneName);
                navigateTo('denunciar');
                showToast(`Zona seleccionada para denuncia: ${zoneName}`);
              }}
              onShowToast={showToast}
            />
            <PamaView
              pamaPrograms={state.siteContent.pamaPrograms || []}
              onNavigate={navigateTo}
            />
            <NivelesView
              points={state.siteContent.mercuryPoints}
              comments={state.comments}
              users={state.users}
              currentUser={currentUser}
              onAddComment={handleAddComment}
              onEditComment={handleEditComment}
              onDeleteComment={handleDeleteComment}
              onNavigate={navigateTo}
            />
            <ContaminantesView contaminants={state.siteContent.contaminants} />
            <MitosView
              myths={state.siteContent.myths}
              comments={state.comments}
              users={state.users}
              currentUser={currentUser}
              onAddComment={handleAddComment}
              onEditComment={handleEditComment}
              onDeleteComment={handleDeleteComment}
              onNavigate={navigateTo}
              onCursorFeedback={triggerCursorFeedback}
              onAwardPoints={(pts) => {
                if (!currentUser) return;
                setState((prev) => ({
                  ...prev,
                  users: prev.users.map((u) =>
                    u.id === currentUser.id ? { ...u, points: (u.points || 0) + pts } : u
                  ),
                }));
              }}
            />
            <DinamicasView
              siteContent={state.siteContent}
              experiences={state.experiences}
              users={state.users}
              currentUser={currentUser}
              onOpenDynamic={handleOpenDynamic}
              onPublishExperience={handlePublishExperience}
              onDeleteExperience={handleDeleteExperience}
              onNavigate={navigateTo}
            />
            <EncuestaView
              questions={state.siteContent.surveyQuestions}
              onSubmitSurvey={handleSubmitSurvey}
            />
            <DenunciarView
              key={reportPrefillLocation || 'default'}
              prefilledLocation={reportPrefillLocation}
              onSubmitReport={handleSubmitReport}
              onShowToast={showToast}
            />
          </div>
        ) : null}
        {activeView === 'acceso' ? (
          <LoginView onLogin={handleLogin} onOpenRegister={openRegisterModal} />
        ) : null}
        {activeView === 'perfil' && currentUser ? (
          <PerfilView
            key={currentUser.id}
            currentUser={currentUser}
            onUpdateProfile={handleUpdateProfile}
            onLogout={handleLogout}
            onNavigate={navigateTo}
            onShowToast={showToast}
          />
        ) : null}
        {activeView === 'admin' && currentUser?.role === 'Administrador' ? (
          <AdminPanel
            adminTab={adminTab}
            onChangeTab={setAdminTab}
            state={state}
            onUpdateState={setState}
            onOpenUserModal={handleOpenUserModal}
            onDeleteRiskUser={handleDeleteRiskUser}
            onDeleteComment={handleDeleteComment}
            onDeleteExperience={handleDeleteExperience}
            onShowToast={showToast}
          />
        ) : null}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="brand-logo-wrap" style={{ width: '34px', height: '34px' }}>
              <img
                src="/assets/logo-nanay.jpg"
                alt="Logo SOS Río Nanay"
                className="brand-logo-img"
              />
            </span>
            <span>
              <strong>Nanay Vivo — SOS Río Nanay</strong> · Plataforma ciudadana por el agua limpia
              y la defensa de la cuenca del Nanay (Iquitos, Loreto).
            </span>
          </div>
          <div className="footer-links">
            <a
              href="#niveles"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('niveles');
              }}
            >
              Niveles
            </a>
            <a
              href="#mitos"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('mitos');
              }}
            >
              Mitos y verdades
            </a>
            <a
              href="#denunciar"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('denunciar');
              }}
            >
              Denuncia anónima
            </a>
          </div>
        </div>
      </footer>

      {modal ? (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModal(null);
          }}
        >
          <div className="modal-card">
            <div className="modal-header">
              <h3>{modal.title}</h3>
              <button
                type="button"
                className="modal-close"
                aria-label="Cerrar ventana"
                onClick={() => setModal(null)}
              >
                &times;
              </button>
            </div>
            <div className="modal-body">{modal.content}</div>
          </div>
        </div>
      ) : null}

      <div className="toast-container" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type}`}>
            {t.message}
          </div>
        ))}
      </div>

      {showScrollTop ? (
        <button
          type="button"
          className="scroll-top-fab"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Subir arriba"
        >
          <span>↑</span>
          <span>Subir</span>
        </button>
      ) : null}

      {activeView !== 'admin' ? (
        <nav className="mobile-floating-dock" aria-label="Accesos rápidos en celular">
          <button
            type="button"
            className={`mobile-fab-pill ${activeView === 'home' && activeSection === 'inicio' ? 'active' : ''}`}
            onClick={() => navigateTo('inicio')}
          >
            <span>🗺️</span>
            <span>Mapa</span>
          </button>
          <button
            type="button"
            className={`mobile-fab-pill ${activeView === 'home' && activeSection === 'pama' ? 'active' : ''}`}
            onClick={() => navigateTo('pama')}
          >
            <span>🌿</span>
            <span>PAMA</span>
          </button>
          <button
            type="button"
            className={`mobile-fab-pill ${activeView === 'home' && activeSection === 'niveles' ? 'active' : ''}`}
            onClick={() => navigateTo('niveles')}
          >
            <span>📊</span>
            <span>Niveles</span>
          </button>
          <button
            type="button"
            className="mobile-fab-pill alert"
            onClick={() => navigateTo('denunciar')}
          >
            <span>🚨</span>
            <span>Denunciar</span>
          </button>
          <button
            type="button"
            className="mobile-fab-pill top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Subir arriba"
          >
            <span>↑</span>
          </button>
        </nav>
      ) : null}

      <AnimeCursor feedback={cursorFeedback} />
    </div>
  );
}
