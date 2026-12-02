export const STORAGE_KEY = 'nanay_vivo_react_state_v1';

export const AVATAR_COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#0ea5e9'];

export const DEFAULT_STATE = {
  siteContent: {
    hero: {
      title: 'Cuidemos el río Nanay',
      subtitle:
        'Información clara sobre la contaminación con mercurio, cómo nos afecta y cómo puedes participar y denunciar.',
      currentLevel: 'Medio',
      reportsBaseCount: 126,
      participantsCount: 1240,
      imageUrl: '/assets/rio-nanay.jpg',
      imageCaption: 'Río Nanay, Loreto — Monitoreo ciudadano',
    },
    mercuryPoints: [
      {
        id: 'pt-1',
        name: 'Punto 1: Bocatoma',
        sample: 'agua',
        level: 'Bajo',
        value: '0.18',
        date: '18 Nov 2026',
      },
      {
        id: 'pt-2',
        name: 'Punto 2: Zona de pesca',
        sample: 'pez',
        level: 'Medio',
        value: '0.74',
        date: '18 Nov 2026',
      },
      {
        id: 'pt-3',
        name: 'Punto 3: Zona minera',
        sample: 'sedimento',
        level: 'Alto',
        value: '1.65',
        date: '18 Nov 2026',
      },
    ],
    contaminants: [
      {
        id: 'cont-1',
        name: 'Mercurio',
        description:
          'Metal tóxico usado en la minería de oro. Se acumula en peces y llega a las personas.',
        detail:
          'En el agua se transforma en metilmercurio, afectando el sistema nervioso y la salud materno-infantil.',
        priority: true,
      },
      {
        id: 'cont-2',
        name: 'Hidrocarburos',
        description:
          'Combustibles y aceites de embarcaciones y motores que forman capas sobre el agua.',
        detail:
          'Disminuyen el oxígeno del agua, dañan branquias de peces y contaminan riberas.',
        priority: false,
      },
      {
        id: 'cont-3',
        name: 'Residuos sólidos',
        description:
          'Plásticos y basura arrojados a las orillas y arrastrados por la corriente.',
        detail:
          'Se fragmentan en microplásticos e impiden el flujo saludable de quebradas y cochas.',
        priority: false,
      },
      {
        id: 'cont-4',
        name: 'Aguas residuales',
        description:
          'Desagües domésticos sin tratamiento que llevan bacterias y materia orgánica.',
        detail:
          'Elevan el riesgo de enfermedades digestivas y proliferación de coliformes en zonas pobladas.',
        priority: false,
      },
    ],
    myths: [
      {
        id: 'myth-1',
        myth: 'Hervir el agua elimina el mercurio.',
        truth: 'El mercurio no se elimina hirviendo. Hay que evitar la fuente.',
      },
      {
        id: 'myth-2',
        myth: 'Solo afecta a quienes viven junto a la mina.',
        truth: 'Se acumula en peces y llega a quien los consume, lejos del origen.',
      },
      {
        id: 'myth-3',
        myth: 'Si el agua se ve limpia y sin olor, no tiene mercurio.',
        truth: 'El mercurio disuelto es invisible e inodoro; solo análisis de laboratorio lo detectan.',
      },
      {
        id: 'myth-4',
        myth: 'Todos los peces acumulan la misma cantidad de mercurio.',
        truth: 'Los peces depredadores más grandes concentran más mercurio que los peces herbívoros pequeños.',
      },
    ],
    trivia: [
      {
        id: 'q-1',
        question: '¿Qué actividad humana es la principal fuente de mercurio en el río Nanay?',
        options: ['Minería aurífera aluvial con dragas', 'Pesca artesanal con red', 'Turismo en canoa'],
        answer: 0,
        explanation: 'El mercurio se usa para amalgamar oro y termina en el agua y sedimentos.',
      },
      {
        id: 'q-2',
        question: '¿Hervir el agua del río elimina el mercurio presente en ella?',
        options: ['Sí, después de 10 minutos', 'No, puede incluso concentrarlo al evaporar agua', 'Solo si se agrega limón'],
        answer: 1,
        explanation: 'Hervir elimina bacterias y parásitos, pero no metales pesados como el mercurio.',
      },
      {
        id: 'q-3',
        question: '¿En qué forma química el mercurio se acumula con mayor facilidad en los peces?',
        options: ['Metilmercurio', 'Cloruro de sodio', 'Dióxido de carbono'],
        answer: 0,
        explanation: 'Las bacterias acuáticas convierten el mercurio en metilmercurio, altamente bioacumulable.',
      },
      {
        id: 'q-4',
        question: 'Según los niveles de referencia mostrados, ¿qué rango corresponde al nivel Alto?',
        options: ['Menos de 0,5 mg/kg', 'De 0,5 a 1 mg/kg', 'Más de 1 mg/kg'],
        answer: 2,
        explanation: 'Valores superiores a 1 mg/kg representan nivel Alto y requieren alerta sanitaria.',
      },
      {
        id: 'q-5',
        question: '¿Qué tipo de peces suelen acumular mayor concentración de mercurio?',
        options: ['Peces carnívoros grandes (ej. zúngaro, doncella)', 'Peces herbívoros pequeños', 'Todos exactamente igual'],
        answer: 0,
        explanation: 'Por biomagnificación, los depredadores al final de la cadena acumulan más mercurio.',
      },
      {
        id: 'q-6',
        question: '¿Por qué es importante el monitoreo en la zona de Bocatoma?',
        options: ['Porque abastece de agua captada para la población', 'Porque es zona turística de surf', 'Porque allí no corre el agua'],
        answer: 0,
        explanation: 'Vigilar la bocatoma permite proteger la fuente de agua potable de la ciudad.',
      },
      {
        id: 'q-7',
        question: '¿A quiénes puede afectar el mercurio liberado en la parte alta del río?',
        options: ['Solo a los operarios de dragas', 'A comunidades y consumidores de pescado río abajo', 'Únicamente a las aves'],
        answer: 1,
        explanation: 'El contaminante viaja en sedimentos y peces a lo largo de toda la cuenca.',
      },
      {
        id: 'q-8',
        question: '¿Qué otros contaminantes afectan al río Nanay además del mercurio?',
        options: ['Hidrocarburos, residuos sólidos y aguas residuales', 'Únicamente arena natural', 'Solo hojas secas'],
        answer: 0,
        explanation: 'El tránsito fluvial, los plásticos y los desagües sin tratar también degradan el río.',
      },
      {
        id: 'q-9',
        question: '¿Qué dato personal se guarda cuando envías una denuncia anónima en Nanay Vivo?',
        options: ['Tu nombre completo y dirección IP', 'Ninguno: no se guarda tu nombre ni tu IP', 'Tu correo electrónico obligatorio'],
        answer: 1,
        explanation: 'La denuncia anónima protege la identidad de quien reporta actividades de riesgo.',
      },
      {
        id: 'q-10',
        question: '¿Cuál es el órgano del cuerpo humano más vulnerable al metilmercurio?',
        options: ['El sistema nervioso, especialmente en gestantes y niños', 'Las uñas', 'El esmalte dental únicamente'],
        answer: 0,
        explanation: 'El metilmercurio es neurotóxico y afecta el desarrollo neurológico infantil.',
      },
    ],
    trueFalse: [
      {
        id: 'tf-1',
        statement: 'Congelar el pescado elimina el mercurio que contiene.',
        isTrue: false,
        explanation: 'Falso. El mercurio permanece unido a las proteínas del pez incluso congelado o cocido.',
      },
      {
        id: 'tf-2',
        statement: 'El mercurio se acumula en los sedimentos del fondo del río.',
        isTrue: true,
        explanation: 'Verdadero. Los sedimentos retienen mercurio y alimentan la cadena trófica acuática.',
      },
      {
        id: 'tf-3',
        statement: 'Cualquier persona puede enviar una denuncia anónima sin crear cuenta.',
        isTrue: true,
        explanation: 'Verdadero. La sección Denunciar es abierta y no registra identidad ni IP.',
      },
      {
        id: 'tf-4',
        statement: 'Los combustibles de motores fuera de borda no afectan al río.',
        isTrue: false,
        explanation: 'Falso. Los hidrocarburos forman capas sobre el agua y afectan la fauna acuática.',
      },
      {
        id: 'tf-5',
        statement: 'Elegir peces pequeños herbívoros reduce la exposición al mercurio frente a grandes depredadores.',
        isTrue: true,
        explanation: 'Verdadero. Tienen menor tiempo y nivel trófico de bioacumulación.',
      },
    ],
    commitments: [
      { id: 'c-1', text: 'No arrojar plásticos, pilas ni aceites al río o quebradas', count: 312 },
      { id: 'c-2', text: 'Informar a mi familia que hervir el agua no quita el mercurio', count: 248 },
      { id: 'c-3', text: 'Reportar anónimamente dragas o vertimientos ilegales', count: 194 },
      { id: 'c-4', text: 'Preferir pescado de zonas seguras y especies de menor tamaño', count: 285 },
    ],
    surveyQuestions: [
      {
        id: 'sq-1',
        text: '1. ¿Con qué frecuencia consume pescado del Nanay?',
        options: ['Nunca', 'A veces', 'Siempre'],
        counts: { Nunca: 18, 'A veces': 74, Siempre: 41 },
      },
      {
        id: 'sq-2',
        text: '2. ¿Ha notado cambios en el agua o los peces?',
        options: ['Sí', 'No', 'No sé'],
        counts: { Sí: 89, No: 21, 'No sé': 23 },
      },
      {
        id: 'sq-3',
        text: '3. ¿Conoce los riesgos del mercurio para la salud?',
        options: ['Mucho', 'Poco', 'Nada'],
        counts: { Mucho: 46, Poco: 69, Nada: 18 },
      },
    ],
    pamaPrograms: [
      {
        id: 'pama-1',
        axis: 'Prevención en fuente',
        title: 'Control de dragas, mercurio e hidrocarburos',
        measure:
          'Vigilancia georreferenciada en el Alto Nanay y registro ciudadano de alertas sin exposición de identidad.',
        indicator: 'Denuncias anónimas atendidas y puntos críticos vigilados',
        status: 'Prioritario',
        targetSection: 'denunciar',
      },
      {
        id: 'pama-2',
        axis: 'Monitoreo ambiental',
        title: 'Vigilancia de calidad del agua, peces y sedimento',
        measure:
          'Medición periódica de mercurio (mg/kg) en Bocatoma, Zona de Pesca y Zona Minera para proteger el agua potable.',
        indicator: 'Muestras evaluadas bajo umbral < 0,5 mg/kg',
        status: 'En ejecución',
        targetSection: 'niveles',
      },
      {
        id: 'pama-3',
        axis: 'Mitigación sanitaria',
        title: 'Orientación alimentaria y prevención en comunidades',
        measure:
          'Difusión de mitos y verdades sobre el mercurio, consumo seguro de especies pequeñas y cuidado materno-infantil.',
        indicator: 'Familias informadas sobre consumo seguro',
        status: 'Vigilancia activa',
        targetSection: 'mitos',
      },
      {
        id: 'pama-4',
        axis: 'Participación ciudadana',
        title: 'Educación ambiental, encuesta y compromiso verde',
        measure:
          'Evaluación participativa mediante encuesta ciudadana, dinámicas educativas y testimonios comunitarios.',
        indicator: 'Participantes activos y compromisos verdes asumidos',
        status: 'En ejecución',
        targetSection: 'dinamicas',
      },
    ],
  },
  users: [
    {
      id: 'u-1',
      name: 'Usuario 1',
      email: 'correo1@ejemplo.com',
      password: '1234',
      role: 'Visitante',
      community: 'Santa Clara',
      status: 'Activo',
      riskReason: '',
      avatarColor: '#3b82f6',
      avatarImage: '',
      points: 40,
      pledges: ['c-1'],
    },
    {
      id: 'u-2',
      name: 'Usuario 2',
      email: 'correo2@ejemplo.com',
      password: '1234',
      role: 'Visitante',
      community: 'Mazán',
      status: 'En riesgo',
      riskReason: 'Reportado por comentarios agresivos y difusión de información falsa.',
      avatarColor: '#ef4444',
      avatarImage: '',
      points: 0,
      pledges: [],
    },
    {
      id: 'u-3',
      name: 'Usuario 3',
      email: 'correo3@ejemplo.com',
      password: '1234',
      role: 'Visitante',
      community: 'Santo Tomás',
      status: 'Activo',
      riskReason: '',
      avatarColor: '#10b981',
      avatarImage: '',
      points: 70,
      pledges: ['c-2', 'c-4'],
    },
    {
      id: 'u-admin',
      name: 'Administrador Nanay',
      email: 'admin@nanay.org',
      password: 'admin123',
      role: 'Administrador',
      community: 'Iquitos',
      status: 'Activo',
      riskReason: '',
      avatarColor: '#8b5cf6',
      avatarImage: '',
      points: 100,
      pledges: [],
    },
  ],
  blockedEmails: [],
  comments: [
    {
      id: 'cm-1',
      section: 'niveles',
      authorId: 'u-1',
      authorName: 'Usuario 1',
      authorCommunity: 'Santa Clara',
      authorRole: 'Visitante',
      text: 'Es muy útil ver la comparación entre la Bocatoma y la zona minera para tomar precauciones.',
      createdAt: '20 Nov 2026',
      adminReply: 'Gracias por comentar. Actualizamos las mediciones cada quincena.',
    },
    {
      id: 'cm-2',
      section: 'mitos',
      authorId: 'u-3',
      authorName: 'Usuario 3',
      authorCommunity: 'Santo Tomás',
      authorRole: 'Visitante',
      text: 'En mi comunidad muchos pensaban que hervir el agua quitaba todo; compartiré esta guía.',
      createdAt: '21 Nov 2026',
      adminReply: '',
    },
  ],
  experiences: [
    {
      id: 'exp-1',
      authorId: 'u-3',
      authorName: 'Usuario 3',
      community: 'Santo Tomás',
      text: 'Notamos turbidez inusual en la quebrada después del paso de embarcaciones con motores grandes y organizamos una charla vecinal.',
      createdAt: '19 Nov 2026',
    },
    {
      id: 'exp-2',
      authorId: 'u-1',
      authorName: 'Usuario 1',
      community: 'Santa Clara',
      text: 'En la escuela local hicimos la dinámica de mitos y verdades y los estudiantes se comprometieron a cuidar la orilla.',
      createdAt: '22 Nov 2026',
    },
  ],
  reports: [
    {
      id: 'rep-1',
      code: 'NV-2026-0127',
      type: 'Mercurio / Minería ilegal',
      location: 'Quebrada Alto Nanay',
      description: 'Presencia de balsa draga operando cerca de la curva del río en horario nocturno.',
      mediaDataUrl: '',
      mediaType: '',
      createdAt: '20 Nov 2026',
      status: 'En revisión',
      adminNote: 'Derivado al equipo de verificación territorial.',
    },
    {
      id: 'rep-2',
      code: 'NV-2026-0128',
      type: 'Hidrocarburos',
      location: 'Puerto Bellavista Nanay',
      description: 'Mancha visible de combustible en la orilla junto a embarcadero.',
      mediaDataUrl: '',
      mediaType: '',
      createdAt: '23 Nov 2026',
      status: 'Pendiente',
      adminNote: '',
    },
  ],
  currentUserId: null,
};

export function cloneData(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function loadAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneData(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...cloneData(DEFAULT_STATE),
      ...parsed,
      siteContent: {
        ...cloneData(DEFAULT_STATE.siteContent),
        ...(parsed.siteContent || {}),
      },
    };
  } catch {
    return cloneData(DEFAULT_STATE);
  }
}

export function todayLabel() {
  return new Date().toLocaleDateString('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatNumber(n) {
  return Number(n || 0).toLocaleString('es-PE');
}
