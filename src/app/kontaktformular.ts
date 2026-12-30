import { DOCUMENT } from '@angular/common';
import { afterNextRender, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { anfrage } from './kontakt';

@Component({
  selector: 'app-kontaktformular',
  imports: [RouterLink],
  templateUrl: './kontaktformular.html',
})
export class Kontaktformular {
  private readonly dokument = inject(DOCUMENT);
  /** Erst im Browser freigeben, damit vorher nichts als normales Formular abgeschickt wird. */
  protected readonly bereit = signal(false);
  protected readonly themen = [
    'Kompassgespräch',
    '3 Monats Begleitung',
    '6 Monats Begleitung',
    'Systemisches Coaching',
    'Pilates 1:1',
    'Yoga 1:1',
    'Ernährungsberatung',
    'Testbasierte Gesundheit',
    'Retreat / Event / Unternehmen',
    'Ich weiß noch nicht, was zu mir passt',
  ];

  constructor() {
    afterNextRender(() => this.bereit.set(true));
  }

  /** Öffnet das Mailprogramm mit der fertigen Nachricht. Es wird nichts an Dritte geschickt. */
  protected senden(ereignis: Event) {
    ereignis.preventDefault();
    const daten = new FormData(ereignis.target as HTMLFormElement);
    const wert = (feld: string) => String(daten.get(feld) ?? '').trim();
    const thema = wert('thema');
    const text = [
      wert('nachricht'),
      '',
      `Name: ${wert('name')}`,
      `E-Mail: ${wert('email')}`,
      `Interesse: ${thema || 'nicht ausgewählt'}`,
    ].join('\n');

    this.dokument.location.href = anfrage(`Anfrage: ${thema || 'über die Website'}`, text);
  }
}
