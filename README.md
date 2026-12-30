# heikekrausz-website

Website von Heike Krauß, gebaut mit Angular und Tailwind.

```bash
npm install
npm start      # lokal ansehen auf http://localhost:4200
npm test       # Tests
npm run build  # fertige Seiten in dist/heikekrausz-website/browser
```

Jede Seite wird beim Bauen als eigene HTML-Datei erzeugt, ein Server ist nicht nötig.

- Texte und Preise: `src/app/seiten/`
- Telefon, Mail und externe Links: `src/app/kontakt.ts`
- Farben und Schriften: `src/styles.css`
- Bilder: `public/bilder/`

Die Anfrage-Knöpfe öffnen das Mailprogramm der Besucherin. Die Datenschutzinformation liegt extern und ist nur verlinkt.
