// src/app/app.spec.ts
import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app';  // ← Cambia 'App' por 'AppComponent'

describe('AppComponent', () => {  // ← Cambia 'App' por 'AppComponent'
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],  // ← Si es standalone
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);  // ← Cambia aquí
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'proyect1' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);  // ← Cambia aquí
    const app = fixture.componentInstance;
    expect(app.title).toEqual('proyect1');
  });

  // ... otros tests
});