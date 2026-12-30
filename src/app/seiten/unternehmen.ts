import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { anfrage, KONTAKT } from '../kontakt';

@Component({
  selector: 'app-unternehmen',
  imports: [RouterLink],
  templateUrl: './unternehmen.html',
})
export class Unternehmen {
  protected readonly kontakt = KONTAKT;
  protected readonly anfrage = anfrage;

  protected readonly angebote = [
    {
      id: 'fuehrungscoaching',
      titel: 'Führungskräfte-Coaching',
      kern: 'Klar führen, wenn sich gerade vieles verändert.',
      texte: [
        'Im individuellen Coaching entsteht Raum, die eigene Situation zu sortieren, die Führungsrolle zu reflektieren und tragfähige Entscheidungen zu entwickeln.',
      ],
      themen: [
        'Rollen- und Auftragsklärung',
        'Führung in Veränderungsprozessen',
        'schwierige Entscheidungen und Gespräche',
        'Selbstführung und persönliche Orientierung',
        'Umgang mit Unsicherheit und Belastung',
        'berufliche Neuorientierung',
      ],
      zusatz: 'Online und persönlich vor Ort möglich.',
      link: 'Führungskräfte-Coaching anfragen',
    },
    {
      id: 'team-change',
      titel: 'Team- & Change-Begleitung',
      kern: 'Veränderung gemeinsam tragfähig machen.',
      texte: [
        'Wenn sich Strukturen, Verantwortlichkeiten oder Zusammenarbeit verändern, braucht es mehr als einen neuen Prozess.',
        'Ich begleite Teams dabei, Orientierung zu gewinnen, unterschiedliche Perspektiven sichtbar zu machen und gemeinsam wieder handlungsfähig zu werden.',
        'Je nach Situation kann das eine punktuelle Moderation, ein Workshop oder eine Begleitung über einen längeren Zeitraum sein.',
      ],
      themen: [],
      zusatz: '',
      link: 'Team- & Change-Begleitung besprechen',
    },
    {
      id: 'gesundheitsfoerderung',
      titel: 'Betriebliche Gesundheitsförderung',
      kern: 'Gesundheit, die im Arbeitsalltag ankommt.',
      texte: [
        'Gesunde Mitarbeitende und Führungskräfte sind eine wichtige Grundlage für langfristige Leistungsfähigkeit und gute Zusammenarbeit.',
        'Ich unterstütze Unternehmen dabei, Gesundheitsförderung alltagstauglich und passend zur jeweiligen Organisation zu gestalten – mit einzelnen Impulsen ebenso wie mit aufeinander abgestimmten Angeboten über einen längeren Zeitraum.',
        'Dabei verbinde ich unterschiedliche Perspektiven auf Gesundheit: Bewegung, Ernährung, Stressregulation, Regeneration und Achtsamkeit – immer mit Blick darauf, was die Menschen in ihrem Arbeitsalltag tatsächlich brauchen.',
      ],
      themen: [
        'Workshops und Impulsvorträge',
        'Gesundheitstage und Aktionstage',
        'Pilates, Yoga und Bewegungsangebote',
        'Achtsamkeit und Meditation',
        'Ernährung und gesunde Routinen',
        'Stressmanagement und Regeneration',
        'längerfristige Gesundheitsprogramme',
      ],
      zusatz: '',
      link: 'Gesundheitsförderung besprechen',
    },
  ];
}
