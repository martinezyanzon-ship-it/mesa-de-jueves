export const CRITERIA = [
  { id: 'sabor', label: 'Sabor' },
  { id: 'presentacion', label: 'Presentación' },
  { id: 'servicio', label: 'Servicio (atención)' },
  { id: 'velocidad', label: 'Velocidad del servicio' },
  { id: 'ambiente', label: 'Ambiente' },
  { id: 'precio', label: 'Relación precio / calidad' },
];

export const CATEGORIES = [
  'Parrilla',
  'Pizzería',
  'Restaurante',
  'Bodegón',
  'Café / Bar',
  'Cocina internacional',
  'Heladería',
  'Otro',
];

export const PRICE_RANGES = ['$', '$$', '$$$', '$$$$'];

export function verdict(score) {
  if (score >= 9) return 'Excepcional';
  if (score >= 8) return 'Muy recomendable';
  if (score >= 7) return 'Vale la pena';
  if (score >= 6) return 'Aceptable';
  if (score >= 4) return 'Mejorable';
  if (score > 0) return 'Para olvidar';
  return 'Sin veredicto';
}

export function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}
