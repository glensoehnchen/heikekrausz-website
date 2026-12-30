import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { anfrage } from './kontakt';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('zeigt auf jeder Seite eine Überschrift', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    for (const route of routes.filter((r) => r.component)) {
      await router.navigateByUrl('/' + route.path);
      await fixture.whenStable();
      const titel = (fixture.nativeElement as HTMLElement).querySelectorAll('main h1');
      expect(titel.length, `/${route.path}`).toBe(1);
    }
  });

  it('führt jeden Unterpunkt im Menü zu einem vorhandenen Abschnitt', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const ziele = [...element.querySelectorAll('nav a[href*="#"]')].map((a) =>
      a.getAttribute('href')!,
    );
    expect(ziele.length).toBeGreaterThan(10);

    for (const ziel of ziele) {
      await router.navigateByUrl(ziel);
      await fixture.whenStable();
      expect(element.querySelector(`main #${ziel.split('#')[1]}`), ziel).not.toBeNull();
    }
  });

  it('hängt den Text einer Anfrage an die Mail an', () => {
    expect(anfrage('Frage', 'Hallo\nHeike & Co')).toBe(
      'mailto:hallo@heikekrausz.de?subject=Frage&body=Hallo%0D%0AHeike%20%26%20Co',
    );
  });

  it('kodiert den Betreff einer Anfrage', () => {
    expect(anfrage('Yoga & Pilates')).toBe(
      'mailto:hallo@heikekrausz.de?subject=Yoga%20%26%20Pilates',
    );
  });
});
