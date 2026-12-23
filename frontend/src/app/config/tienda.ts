export const TIENDA = {
  nombre: 'SEWEN.MZL',
  slogan: 'Elegancia que se mueve contigo',
  whatsapp: '573000000000',
  instagram: 'https://instagram.com/sewen.mzl',
  ciudad: 'Manizales, Colombia'
};

export function linkWhatsapp(mensaje: string) {
  return `https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}