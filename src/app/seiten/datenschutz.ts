import { Component } from '@angular/core';
import { KONTAKT } from '../kontakt';

@Component({
  selector: 'app-datenschutz',
  templateUrl: './datenschutz.html',
})
export class Datenschutz {
  protected readonly kontakt = KONTAKT;
}
