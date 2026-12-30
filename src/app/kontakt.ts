export const KONTAKT = {
  telefon: '0151-20112443',
  telefonLink: 'tel:+4915120112443',
  whatsapp:
    'https://wa.me/4915120112443?text=Hallo%20Heike%2C%20ich%20interessiere%20mich%20f%C3%BCr%20deine%20Begleitung',
  mail: 'hallo@heikekrausz.de',
  instagram: 'https://ig.me/m/heike_krausz',
  onlinePilates: 'https://app.zenamu.com/heikekrausz',
  retreat: 'https://page.funnelcockpit.com/RWcWgMwcWAW69pr2Q',
  datenschutz: 'https://page.funnelcockpit.com/KtRZy6GRDZzYWBfd4',
} as const;

/** Öffnet das Mailprogramm mit vorausgefülltem Betreff. Es wird nichts an Dritte geschickt. */
export function anfrage(betreff: string, text?: string): string {
  const link = `mailto:${KONTAKT.mail}?subject=${encodeURIComponent(betreff)}`;
  return text ? `${link}&body=${encodeURIComponent(text.replace(/\r?\n/g, '\r\n'))}` : link;
}
