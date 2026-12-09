import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Asignatura {
  asignaturaId: number;
  nombre: string;
  descripcion: string;
  numCredito: number;
  semestreAsignatura: number;
  estado: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  // Ruta relativa que empieza por /api/: el servidor (Caddy) la dirige al backend.
  private readonly url = '/api/asignaturas';

  asignaturas: Asignatura[] = [];
  cargando = false;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando = true;
    this.error = '';
    this.http.get<Asignatura[]>(this.url).subscribe({
      next: datos => {
        this.asignaturas = datos;
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se pudo consultar el backend.';
        this.cargando = false;
      }
    });
  }
}
