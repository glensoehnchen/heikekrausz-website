import { Component } from '@angular/core';

@Component({
  selector: 'app-netzwerk',
  templateUrl: './netzwerk.html',
})
export class Netzwerk {
  protected readonly partner = [
    {
      name: 'Sabine Strobel',
      text: 'Coaching, Team- und Führungskräfteentwicklung',
      url: 'https://www.strobel-coaching.de/coachhannover.html',
    },
    { name: 'Anne Ernst', text: 'systemische Beratung', url: 'https://www.anne-ernst.de/' },
    {
      name: 'Marion Glasmeyer',
      text: 'Yoga, Fitness, Coaching',
      url: 'https://www.leichtigkeit-hannover.de/',
    },
  ];
}
