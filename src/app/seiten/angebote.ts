import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { anfrage, KONTAKT } from '../kontakt';
import { Kontaktformular } from '../kontaktformular';

@Component({
  selector: 'app-angebote',
  imports: [RouterLink, NgOptimizedImage, Kontaktformular],
  templateUrl: './angebote.html',
})
export class Angebote {
  protected readonly kontakt = KONTAKT;
  protected readonly anfrage = anfrage;

  protected readonly einstiege = [
    {
      bereich: 'Körper & Gesundheit',
      titel: 'Ich möchte mich wieder richtig gut fühlen.',
      texte: [
        'Du möchtest mehr Energie haben, wieder regelmäßig etwas für deinen Körper tun oder deine Ernährung so gestalten, dass sie zu deinem Alltag passt.',
        'Pilates, Yoga, Ernährungsberatung und testbasierte Gesundheit können dabei dein Einstieg sein.',
      ],
      ziel: 'bewegung',
      link: 'Gesundheit & Bewegung',
    },
    {
      bereich: 'Klarheit & Coaching',
      titel: 'Ich möchte etwas sortieren.',
      texte: [
        'Eine Entscheidung steht an. Im Job hakt es. Eine Situation beschäftigt dich immer wieder. Oder du weißt, dass sich etwas verändern soll – nur noch nicht genau wie.',
        'Im systemischen Coaching schaffen wir Klarheit und schauen auf deinen nächsten sinnvollen Schritt.',
      ],
      ziel: 'coaching',
      link: 'Coaching',
    },
    {
      bereich: 'Das große Ganze',
      titel: 'Ich merke, da hängt mehr zusammen.',
      texte: [
        'Vielleicht geht es um deine Energie. Gleichzeitig um deinen Job, deinen Alltag oder die Frage, wie du deine nächsten Jahre eigentlich leben möchtest.',
        'Dann müssen wir diese Themen nicht künstlich voneinander trennen.',
      ],
      ziel: 'ganzheitlich',
      link: 'Ganzheitliche Begleitung',
    },
  ];

  protected readonly pakete = [
    {
      dauer: '3 Monate',
      name: 'Verändern',
      preis: '1.790 €',
      texte: [
        'Du weißt schon, dass du etwas verändern möchtest – und willst nicht nur darüber nachdenken, sondern ins Tun kommen.',
        'Drei Monate arbeiten wir an den Themen, die dich jetzt weiterbringen. Bewegung, Ernährung und Coaching verbinden wir so, wie es zu dir und zu deinem Leben passt.',
        'Du musst dich nicht einem fertigen Programm anpassen. Wir passen die Begleitung an dich an.',
      ],
      termine: '12 persönliche 1:1-Termine, je 60 Min.',
      checkins: '3 zusätzliche Check-ins, je 30 Min.',
    },
    {
      dauer: '6 Monate',
      name: 'Neue Aussichten',
      preis: '2.990 €',
      texte: [
        'Du möchtest nicht nur etwas verändern, sondern neue Routinen so fest in deinem Leben verankern, dass sie auch langfristig zu dir passen.',
        'Sechs Monate nehmen wir uns Zeit, Gesundheit, Alltag, persönliche Themen und deine weitere Lebensgestaltung zusammenzudenken.',
        'Wir verändern, probieren aus und justieren nach – damit Neues nicht nur ein guter Vorsatz bleibt, sondern Schritt für Schritt Teil deines Lebens wird.',
        'Verändern. Festigen. Selbstständig weitergehen.',
      ],
      termine: '18 persönliche 1:1-Termine, je 60 Min.',
      checkins: '6 zusätzliche Check-ins, je 30 Min.',
    },
  ];

  protected readonly einzelstunden = [
    {
      titel: 'Pilates 1:1',
      kern: 'Bewegung, die zu deinem Körper passt.',
      texte: [
        'Im persönlichen Pilates-Unterricht arbeiten wir individuell an Kraft, Beweglichkeit, Stabilität und einem besseren Körpergefühl.',
        'Kein vorgegebenes Tempo. Wir starten dort, wo dein Körper heute steht.',
      ],
      anfrage: 'Anfrage Pilates',
      link: 'Pilates anfragen',
    },
    {
      titel: 'Yoga 1:1',
      kern: 'Deine Zeit für Bewegung und Regeneration.',
      texte: [
        'Die Privatstunde richtet sich nach dir, deinem Körper und dem, was du gerade brauchst.',
        'Mal darf es um Beweglichkeit und Kraft gehen. Mal um Körperwahrnehmung, Regeneration und darum, für einen Moment aus dem vollen Alltag herauszukommen.',
      ],
      anfrage: 'Anfrage Yoga',
      link: 'Yoga anfragen',
    },
  ];

  protected readonly tests = [
    { name: 'Balance Test', preis: '111 €', text: 'Analyse des Omega-6:3-Verhältnisses.' },
    {
      name: 'Gut Health Test',
      preis: '122 €',
      text: 'Zur Betrachtung ausgewählter darmbezogener Biomarker.',
    },
    { name: 'Vitamin-D-Test', preis: '55 €', text: 'Zur Bestimmung des Vitamin-D-Spiegels.' },
  ];
}
