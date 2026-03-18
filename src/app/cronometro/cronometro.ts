import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-cronometro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cronometro.html',
  styles: [`
    .pagina {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      background-color: #b0b0b0;
      font-family: 'Arial Black', Arial, sans-serif;
      gap: 12px;
    }
    .titulo-principal {
      color: #cc0000;
      font-size: 1.6rem;
      font-weight: 900;
      text-transform: uppercase;
      text-align: center;
      margin: 0;
      letter-spacing: 1px;
    }
    .subtitulo {
      color: #cc0000;
      font-size: 1.3rem;
      font-weight: 700;
      margin: 0 0 10px 0;
    }
    .cronometro-contenedor {
      border: 3px solid #cc0000;
      background-color: #b8b8b8;
      padding: 24px 40px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      min-width: 320px;
    }
    .cronometro-label {
      color: #cc0000;
      font-size: 1.1rem;
      font-weight: 700;
      margin: 0;
    }
    .display-tiempo {
      border: 3px solid #cc0000;
      padding: 10px 24px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .display-tiempo span {
      color: #cc0000;
      font-size: 2.5rem;
      font-weight: 900;
      letter-spacing: 2px;
    }
    .botones {
      display: flex;
      gap: 20px;
    }
    .btn {
      border: 2px solid #cc0000;
      border-radius: 20px;
      background: transparent;
      color: #cc0000;
      font-size: 1rem;
      font-weight: 700;
      padding: 8px 24px;
      cursor: pointer;
      transition: background 0.2s, color 0.2s;
    }
    .btn:hover {
      background-color: #cc0000;
      color: #fff;
    }
    .footer-label {
      color: #cc0000;
      font-size: 1.1rem;
      font-weight: 700;
      margin: 4px 0 0 0;
    }
  `]
})
export class Cronometro implements OnInit, OnDestroy {

  // Segundos totales acumulados
  totalSegundos: number = 0;

  // Lo que se muestra en pantalla
  minutos: string = '00';
  segundos: string = '00';

  private suscripcion: Subscription | null = null;

  constructor(private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.empezar();
  }

  // Convierte los segundos totales a MM:SS
  private actualizarDisplay(total: number): void {
    const mins = Math.floor(total / 60);
    const segs = total % 60;
    this.minutos = mins.toString().padStart(2, '0');
    this.segundos = segs.toString().padStart(2, '0');
  }

  private crearCronometroObservable(): Observable<number> {
    return new Observable<number>(observador => {
      const intervalo = setInterval(() => {
        this.totalSegundos++;
        observador.next(this.totalSegundos);
      }, 1000);

      return () => {
        clearInterval(intervalo);
      };
    });
  }

  empezar(): void {
    if (this.suscripcion && !this.suscripcion.closed) return;
    const cronometro$ = this.crearCronometroObservable();
    this.suscripcion = cronometro$.subscribe({
      next: (total) => {
        this.actualizarDisplay(total);
        this.cd.detectChanges();
      },
      error: (err) => { console.error('Error:', err); },
      complete: () => { console.log('Completado'); }
    });
  }

  reiniciar(): void {
    if (this.suscripcion) {
      this.suscripcion.unsubscribe();
      this.suscripcion = null;
    }
    this.totalSegundos = 0;
    this.minutos = '00';
    this.segundos = '00';
    this.empezar();
  }

  ngOnDestroy(): void {
    if (this.suscripcion) {
      this.suscripcion.unsubscribe();
    }
  }
}