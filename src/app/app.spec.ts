import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { PROFILE } from './profile.data';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render profile name and contact links', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(PROFILE.name);
    expect(compiled.querySelectorAll('.link-card').length).toBe(PROFILE.contacts.length);
  });
});
