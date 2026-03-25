import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-estudiantes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div style="padding:2rem">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem">
        <h2>Gestión de Estudiantes</h2>
        <div>
          <a routerLink="/carreras" style="margin-right:1rem">Carreras</a>
          <a routerLink="/facultades" style="margin-right:1rem">Facultades</a>
          <a routerLink="/turnos" style="margin-right:1rem">Turnos</a>
          <button (click)="cerrarSesion()" style="padding:.4rem .8rem; background:#e74c3c; color:white; border:none; border-radius:4px; cursor:pointer">
            Cerrar sesión
          </button>
          <button (click)="generarError()"
            style="padding:.4rem .8rem; background:#8e44ad; color:white; border:none; border-radius:4px; cursor:pointer; margin-left:.5rem">
            Generar Error
          </button>
        </div>
      </div>

      <!-- Formulario -->
      <div style="background:#f9f9f9; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem">
        <h3>{{ editandoId ? 'Editar estudiante' : 'Nuevo estudiante' }}</h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-top:1rem">
          <input [(ngModel)]="form.nombres"   placeholder="Nombres"   style="padding:.5rem; border:1px solid #ddd; border-radius:4px">
          <input [(ngModel)]="form.apellidos" placeholder="Apellidos" style="padding:.5rem; border:1px solid #ddd; border-radius:4px">
          <input [(ngModel)]="form.codigo"    placeholder="Código"    style="padding:.5rem; border:1px solid #ddd; border-radius:4px">
          <input [(ngModel)]="form.email"     placeholder="Email"     style="padding:.5rem; border:1px solid #ddd; border-radius:4px">
          <select [(ngModel)]="form.carrera_id" style="padding:.5rem; border:1px solid #ddd; border-radius:4px">
            <option value="">-- Selecciona carrera --</option>
            <option *ngFor="let c of carreras" [value]="c.id">{{ c.nombre }}</option>
          </select>
          <select [(ngModel)]="form.turno_id" style="padding:.5rem; border:1px solid #ddd; border-radius:4px">
            <option value="">-- Selecciona turno --</option>
            <option *ngFor="let t of turnos" [value]="t.id">{{ t.nombre }}</option>
          </select>
        </div>
        <div style="margin-top:1rem">
          <button (click)="editandoId ? actualizar() : crear()"
            style="padding:.5rem 1.5rem; background:#3B8BD4; color:white; border:none; border-radius:4px; cursor:pointer; margin-right:.5rem">
            {{ editandoId ? 'Actualizar' : 'Crear' }}
          </button>
          <button *ngIf="editandoId" (click)="cancelar()"
            style="padding:.5rem 1rem; background:#aaa; color:white; border:none; border-radius:4px; cursor:pointer">
            Cancelar
          </button>
        </div>
      </div>

      <!-- Tabla -->
      <table style="width:100%; border-collapse:collapse; background:white; border-radius:8px; overflow:hidden; box-shadow:0 1px 4px rgba(0,0,0,0.1)">
        <thead style="background:#3B8BD4; color:white">
          <tr>
            <th style="padding:.75rem; text-align:left">Código</th>
            <th style="padding:.75rem; text-align:left">Nombres</th>
            <th style="padding:.75rem; text-align:left">Apellidos</th>
            <th style="padding:.75rem; text-align:left">Carrera</th>
            <th style="padding:.75rem; text-align:left">Turno</th>
            <th style="padding:.75rem; text-align:left">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let e of estudiantes" style="border-bottom:1px solid #eee">
            <td style="padding:.75rem">{{ e.codigo }}</td>
            <td style="padding:.75rem">{{ e.nombres }}</td>
            <td style="padding:.75rem">{{ e.apellidos }}</td>
            <td style="padding:.75rem">{{ e.carrera?.nombre }}</td>
            <td style="padding:.75rem">{{ e.turno?.nombre }}</td>
            <td style="padding:.75rem">
              <button (click)="editar(e)"
                style="padding:.3rem .7rem; background:#f39c12; color:white; border:none; border-radius:4px; cursor:pointer; margin-right:.3rem">
                Editar
              </button>
              <button (click)="eliminar(e.id)"
                style="padding:.3rem .7rem; background:#e74c3c; color:white; border:none; border-radius:4px; cursor:pointer">
                Eliminar
              </button>
            </td>
          </tr>
          <tr *ngIf="estudiantes.length === 0">
            <td colspan="6" style="padding:1rem; text-align:center; color:#aaa">No hay estudiantes registrados</td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class EstudiantesComponent implements OnInit {
  estudiantes: any[] = [];
  carreras: any[] = [];
  turnos: any[] = [];
  editandoId: number | null = null;
  form: any = {};

  constructor(private api: ApiService, private auth: AuthService) {}

  ngOnInit() {
    this.cargarEstudiantes();
    this.api.getAll('carreras').subscribe((d: any) => this.carreras = d);
    this.api.getAll('turnos').subscribe((d: any) => this.turnos = d);
  }

  cargarEstudiantes() {
    this.api.getAll('estudiantes').subscribe((d: any) => this.estudiantes = d);
  }

  crear() {
    this.api.crear('estudiantes', this.form).subscribe({
      next: () => { this.cargarEstudiantes(); this.form = {}; },
      error: err => alert('Error: ' + JSON.stringify(err.error?.errors))
    });
  }

  editar(e: any) {
    this.editandoId = e.id;
    this.form = {
      nombres: e.nombres,
      apellidos: e.apellidos,
      codigo: e.codigo,
      email: e.email,
      carrera_id: e.carrera_id,
      turno_id: e.turno_id
    };
  }

  actualizar() {
    this.api.actualizar('estudiantes', this.editandoId!, this.form).subscribe({
      next: () => { this.cargarEstudiantes(); this.cancelar(); },
      error: err => alert('Error: ' + JSON.stringify(err.error?.errors))
    });
  }

  eliminar(id: number) {
    if (confirm('¿Seguro que deseas eliminar este estudiante?')) {
      this.api.eliminar('estudiantes', id).subscribe(() => this.cargarEstudiantes());
    }
  }

  cancelar() {
    this.editandoId = null;
    this.form = {};
  }

  cerrarSesion() {
    this.auth.logout();
  }

  generarError() {
  this.api.crear('generar-error', {}).subscribe({
    next: () => {},
    error: () => {
      alert('Error generado y guardado en la BD');
    }
  });
}
}
