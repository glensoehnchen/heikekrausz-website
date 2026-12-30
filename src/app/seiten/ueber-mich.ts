import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ueber-mich',
  imports: [RouterLink, NgOptimizedImage],
  templateUrl: './ueber-mich.html',
})
export class UeberMich {
  protected readonly mitbringen = [
    {
      titel: 'Beruf & Führung',
      kern: 'Verantwortung kenne ich nicht nur aus der Theorie.',
      texte: [
        'Mehr als zwei Jahrzehnte Berufserfahrung haben mich durch unterschiedliche Unternehmenswelten geführt – mit Führung, Projekt- und Programmverantwortung, internationaler Zusammenarbeit und Veränderungsprozessen.',
        'Ich weiß, wie es sich anfühlt, Verantwortung zu tragen, Entscheidungen zu treffen und gleichzeitig selbst immer wieder in Veränderung zu sein.',
      ],
      nachweise: [],
    },
    {
      titel: 'Coaching & Change',
      kern: 'Veränderung braucht nicht immer sofort eine Lösung.',
      texte: [
        'Im systemischen Coaching schauen wir darauf, was hinter einer Situation steckt, welche Zusammenhänge wirken und welcher nächste Schritt für dich sinnvoll ist.',
        'Dabei geht es nicht darum, dir fertige Antworten zu geben, sondern Klarheit zu schaffen, damit du deine eigenen Entscheidungen treffen kannst.',
      ],
      nachweise: [
        'Certified Professional Systemic Coach, Quality Austria Academy, nach ISO 17024',
        'Certified Business Trainer, Coach and Change Management Consultant (CBTCCMC), WIFI/WKO Zertifizierungsstelle, nach ÖNORM EN ISO/IEC 17024',
      ],
    },
    {
      titel: 'Bewegung & Körper',
      kern: 'Bewegung, die zu deinem Leben passt.',
      texte: [
        'Bewegung begleitet mich seit meiner Kindheit. Heute verbinde ich diese Erfahrung mit fundierten Ausbildungen in Pilates und Yoga.',
        'Dabei geht es nicht um höher, schneller, weiter, sondern um Kraft, Beweglichkeit, Stabilität und ein gutes Gespür für den eigenen Körper.',
      ],
      nachweise: [
        '140h Pilates Trainer, Deutscher Pilates Verband',
        '250h Yoga, Yoga Alliance',
        '150h Weiterbildungen',
      ],
    },
    {
      titel: 'Ernährung & Gesundheit',
      kern: 'Gesundheit genauer betrachten.',
      texte: [
        'Als ausgebildete Ernährungsberaterin verbinde ich fundiertes Ernährungswissen mit einem alltagstauglichen Blick darauf, was für dich tatsächlich umsetzbar ist.',
        'Wo es sinnvoll ist, können ausgewählte testbasierte Informationen diesen Blick ergänzen.',
        'Dabei geht es nicht um noch mehr Regeln, sondern darum, deinen Körper besser zu verstehen und Veränderungen zu finden, die zu deinem Leben passen.',
      ],
      nachweise: [
        'Ernährungsberater-Lizenz nach staatlich zugelassener Ausbildung, OTL Akademie, zertifiziert nach ZFU und AZAV',
      ],
    },
    {
      titel: 'Achtsamkeit & Meditation',
      kern: 'Ruhe ist nicht Stillstand.',
      texte: [
        'Achtsamkeit und Meditation ergänzen meinen Blick auf Gesundheit und Veränderung. Sie können dabei unterstützen, den eigenen Körper bewusster wahrzunehmen, Stressmuster früher zu erkennen und wieder mehr Klarheit für das zu bekommen, was gerade wichtig ist.',
        'Dabei geht es mir nicht darum, noch eine weitere Routine perfekt zu beherrschen. Sondern darum, kleine Momente zu schaffen, in denen du wieder bei dir ankommst.',
      ],
      nachweise: [
        '12-monatige Ausbildung zur Achtsamkeits- & Meditations-Lehrerin/Trainerin, Achtsamkeits Akademie Maren Schneider',
      ],
    },
  ];
}
