import { studio } from '../data/studio';

export function asset(filename: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + '/assets/' + filename;
}

export function whatsapp(message = 'Hola Urban Studio, quiero consultar por una hora.'): string {
  return 'https://wa.me/' + studio.whatsappNumber + (message ? '?text=' + encodeURIComponent(message) : '');
}

export const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(studio.street + ', ' + studio.city + ', ' + studio.country);

export function formatPrice(amount: number): string {
  return '$' + new Intl.NumberFormat('es-CL').format(amount);
}
