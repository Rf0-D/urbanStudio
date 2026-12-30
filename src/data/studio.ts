export const studio = {
  name: 'Urban Studio',
  whatsappNumber: '56940663834',
  phoneDisplay: '+56 9 4066 3834',
  instagram: 'https://www.instagram.com/_urbanstudio.__/',
  street: 'Claudio Vicuña 786',
  floor: 'Segundo piso',
  city: 'Quilpué',
  region: 'Valparaíso',
  country: 'Chile',
  appointmentPolicy: 'Atención exclusivamente con agenda.',
  landmarks: 'Cerca de la intersección con Andrés Bello. Cruza desde Cruz Verde y busca la entrada señalada en nuestra guía.',
} as const;

export const services = [
  { id: 'classic', name: 'Corte clásico', description: 'Cortes clásicos y modernos.', image: 'fade-1.webp', alt: 'Corte clásico y contemporáneo' },
  { id: 'fade', name: 'Corte fade', description: 'Degradé definido y a tu estilo.', image: 'fade-3.webp', alt: 'Degradé lateral' },
  { id: 'hair-beard', name: 'Corte + barba', description: 'Un servicio combinado.', image: 'fade-2.webp', alt: 'Corte y barba delineada' },
  { id: 'beard', name: 'Barba', description: 'Cuidado y perfil de la barba.' },
  { id: 'design', name: 'Líneas y diseños', description: 'Detalles que expresan tu identidad.', image: 'design-1.webp', alt: 'Líneas y diseños en un corte' },
  { id: 'eyebrows', name: 'Perfilado de cejas', description: 'Definición y acabado.' },
] as const;

// Valores extraídos de referencias. Confirmar vigencia antes de publicación pública.
export const normalPrices = [
  { id: 'hair-eyebrows', name: 'Corte + perfilado de cejas', amount: 11000 },
  { id: 'hair-eyebrows-beard', name: 'Corte + perfilado de cejas + barba', amount: 15000 },
  { id: 'beard-eyebrows', name: 'Barba + perfilado de cejas', amount: 8000 },
  { id: 'eyebrows', name: 'Perfilado de cejas', amount: 2000 },
  { id: 'fade-only', name: 'Solo fade', amount: 9000 },
] as const;

export const firstCut = {
  active: true, // Cambiar a false si el propietario retira la promoción.
  availability: 'Disponibilidad limitada',
  prices: [
    { id: 'first-hair-eyebrows', name: 'Corte + perfilado de cejas', amount: 7000 },
    { id: 'first-hair-eyebrows-beard', name: 'Corte + perfilado de cejas + barba', amount: 13000 },
  ],
} as const;

export const gallery = [
  { image: 'creative-1.webp', alt: 'Peinado creativo con puntas y coloración', tall: true },
  { image: 'creative-2.webp', alt: 'Corte con coloración intensa', tall: false },
  { image: 'creative-3.webp', alt: 'Corte azul con líneas laterales', tall: false },
  { image: 'design-1.webp', alt: 'Diseño de líneas en el cabello', tall: false },
  { image: 'creative-4.webp', alt: 'Corte alternativo con color', tall: false },
] as const;
