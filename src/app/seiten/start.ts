import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-start',
  imports: [RouterLink, NgOptimizedImage],
  templateUrl: './start.html',
})
export class Start {
  protected readonly wege = [
    {
      titel: 'Körper & Gesundheit',
      text: 'Bewegung, Ernährung und Routinen, die zu deinem Alltag passen',
    },
    {
      titel: 'Klarheit & Veränderung',
      text: 'Sortieren, was bleiben darf, was nicht mehr passt und was neu entstehen soll.',
    },
    {
      titel: 'Ganzheitliche Begleitung',
      text: 'Wenn mehrere Themen zusammengehören, schauen wir auch gemeinsam auf das Ganze.',
    },
  ];

  protected readonly stimmen = [
    {
      name: 'Kita-Verband Goslar',
      text: 'Heike hat uns eine Stunde lang während unserer Klausurtagung mit den Kindergartenleitungen besucht und dem anstrengenden Tag einen wunderbaren Abschluss beschert! Nach so viel Sitzen und Nachdenken hat Heike uns geholfen, zu entspannen und gemeinsam durchzuatmen. Dazu haben die fantastischen, gut aufeinander abgestimmten Übungen beigetragen, genauso wie Heikes ruhige und zugleich motivierende Art! Eine besonders schöne Geste: Heike hat uns mit einem Handout mit Yoga-Übungen für und mit Kindern überrascht, damit die Kindergartenleitungen diese leicht in ihren Alltag einbauen können. Dieses Treffen war definitiv wertvoll für uns :-)',
    },
    {
      name: 'Jens Grohmann',
      text: 'Eine tolle und sehr kompetente Trainerin. Motivierend und erklärend. Holt jeden dort ab, wo man gerade steht. ...und wertvolle Tipps machen das Gesamtpaket sehr wertvoll.!!!',
    },
    {
      name: 'Katharina Schirmbeck (Geschäftsführerin)',
      text: 'Heike ist nicht nur eine sehr gut ausgebildete Yogalehrerin, sondern auch eine tolle Mentorin. Sie schafft einen sicheren Rahmen und ist immer auf Augenhöhe. Gleichzeitig ist sie Vorbild: Mutig, klar, vorwärtsgerichtet.',
    },
    {
      name: 'Mathias Borschbach (Unternehmer)',
      text: 'Männer-Crawling-Gruppe freitagabends in Nienhagen. Nach einer langen Woche am Schreibtisch waren alle Muskeln verspannt und meine Beweglichkeit stark eingeschränkt. Am Ende der Stunde konnte ich dank Heikes Anleitung nach vielen Jahren endlich wieder mit den Fingerspitzen die Zehen berühren. Tolles Gefühl!',
    },
  ];
}
