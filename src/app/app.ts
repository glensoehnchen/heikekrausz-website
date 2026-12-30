import { ViewportScroller } from '@angular/common';
import { Component, ElementRef, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { KONTAKT } from './kontakt';

interface Seite {
  pfad: string;
  name: string;
  unterpunkte?: { anker: string; name: string }[];
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  host: {
    '(document:click)': 'klickDaneben($event)',
    '(document:keydown.escape)': 'untermenue.set(null)',
  },
})
export class App {
  protected readonly kontakt = KONTAKT;
  protected readonly menuOffen = signal(false);
  protected readonly untermenue = signal<string | null>(null);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly seiten: Seite[] = [
    { pfad: '/', name: 'Startseite' },
    {
      pfad: '/ueber-mich',
      name: 'Über mich',
      unterpunkte: [{ anker: 'was-ich-mitbringe', name: 'Qualifikationen' }],
    },
    {
      pfad: '/angebote',
      name: 'Begleitung & Angebote',
      unterpunkte: [
        { anker: 'ganzheitlich', name: 'Ganzheitliche Begleitung' },
        { anker: 'coaching', name: 'Coaching' },
        { anker: 'bewegung', name: 'Personaltraining' },
        { anker: 'online-pilates', name: 'Online Pilates' },
        { anker: 'ernaehrung', name: 'Gesundheit & Ernährung' },
        { anker: 'retreat', name: 'Retreats' },
      ],
    },
    {
      pfad: '/unternehmen',
      name: 'Für Unternehmen',
      unterpunkte: [
        { anker: 'fuehrungscoaching', name: 'Führungscoaching' },
        { anker: 'team-change', name: 'Team- & Changebegleitung' },
        { anker: 'gesundheitsfoerderung', name: 'Gesundheitsförderung' },
        { anker: 'anfrage', name: 'Unternehmensanfrage' },
      ],
    },
    { pfad: '/netzwerk', name: 'Netzwerk' },
  ];

  constructor() {
    // Sprungmarken unterhalb der feststehenden Kopfzeile anzeigen.
    inject(ViewportScroller).setOffset([0, 88]);
  }

  protected umschalten(pfad: string) {
    this.untermenue.update((offen) => (offen === pfad ? null : pfad));
  }

  protected schliessen() {
    this.menuOffen.set(false);
    this.untermenue.set(null);
  }

  /** Nur schließen, wenn der Fokus sichtbar woanders landet (Safari meldet beim Antippen nichts). */
  protected fokusVerlassen(ereignis: FocusEvent) {
    const ziel = ereignis.relatedTarget as Node | null;
    if (ziel && !(ereignis.currentTarget as HTMLElement).contains(ziel)) {
      this.untermenue.set(null);
    }
  }

  protected klickDaneben(ereignis: Event) {
    const eintrag = (ereignis.target as Element).closest('[data-untermenue]');
    if (!eintrag || !this.element.nativeElement.contains(eintrag)) {
      this.untermenue.set(null);
    }
  }
}
