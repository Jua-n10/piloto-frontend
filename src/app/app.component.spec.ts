import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();
  });

  it('se crea y consulta /api/asignaturas', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    const req = http.expectOne('/api/asignaturas');
    req.flush([{ asignaturaId: 1, nombre: 'Calculo', descripcion: '', numCredito: 3, semestreAsignatura: 1, estado: true }]);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Calculo');
  });
});
