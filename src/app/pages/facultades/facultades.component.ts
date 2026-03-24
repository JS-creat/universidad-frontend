import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-facultades',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div style="padding:2rem">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem">
        <h2>Gestión de Facultades</h2>
        <a routerLink="/estudiantes">Volver a Estudiantes</a>
      </div>

      <div style="background:#f9f9f9; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem">
        <h3>{{ editandoId ? 'Editar facultad' : 'Nueva facultad' }}</h3>
        <div style="display:flex; gap:1rem; margin-top:1rem; flex-wrap:wrap">
          <input [(ngModel)]="form.nombre" placeholder="Nombre de la facultad"
            style="padding:.5rem; border:1px solid #ddd; border-radius:4px; flex:1">
          <input [(ngModel)]="form.codigo" placeholder="Código (ej: FIS)"
            style="padding:.5rem; border:1px solid #ddd; border-radius:4px; width:120px">
          <button (click)="editandoId ? actualizar() : crear()"
            style="padding:.5rem 1.5rem; background:#3B8BD4; color:white; border:none; border-radius:4px; cursor:pointer">
            {{ editandoId ? 'Actualizar' : 'Crear' }}
          </button>
          <button *ngIf="editandoId" (click)="cancelar()"
            style="padding:.5rem 1rem; background:#aaa; color:white; border:none; border-radius:4px; cursor:pointer">
            Cancelar
          </button>
        </div>
      </div>

      <table style="width:100%; border-collapse:collapse; background:white; border-radius:8px; box-shadow:0 1px 4px rgba(0,0,0,0.1)">
        <thead style="background:#3B8BD4; color:white">
          <tr>
            <th style="padding:.75rem; text-align:left">Código</th>
            <th style="padding:.75rem; text-align:left">Nombre</th>
            <th style="padding:.75rem; text-align:left">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let f of facultades" style="border-bottom:1px solid #eee">
            <td style="padding:.75rem">{{ f.codigo }}</td>
            <td style="padding:.75rem">{{ f.nombre }}</td>
            <td style="padding:.75rem">
              <button (click)="editar(f)"
                style="padding:.3rem .7rem; background:#f39c12; color:white; border:none; border-radius:4px; cursor:pointer; margin-right:.3rem">
                Editar
              </button>
              <button (click)="eliminar(f.id)"
                style="padding:.3rem .7rem; background:#e74c3c; color:white; border:none; border-radius:4px; cursor:pointer">
                Eliminar
              </button>
            </td>
          </tr>
          <tr *ngIf="facultades.length === 0">
            <td colspan="3" style="padding:1rem; text-align:center; color:#aaa">No hay facultades registradas</td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class FacultadesComponent implements OnInit {
  facultades: any[] = [];
  editandoId: number | null = null;
  form: any = {};

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.cargarFacultades();
  }

  cargarFacultades() {
    this.api.getAll('facultades').subscribe((d: any) => this.facultades = d);
  }

  crear() {
    this.api.crear('facultades', this.form).subscribe({
      next: () => { this.cargarFacultades(); this.form = {}; },
      error: err => alert('Error: ' + JSON.stringify(err.error?.errors))
    });
  }

  editar(f: any) {
    this.editandoId = f.id;
    this.form = { nombre: f.nombre, codigo: f.codigo };
  }

  actualizar() {
    this.api.actualizar('facultades', this.editandoId!, this.form).subscribe({
      next: () => { this.cargarFacultades(); this.cancelar(); },
      error: err => alert('Error: ' + JSON.stringify(err.error?.errors))
    });
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar esta facultad?')) {
      this.api.eliminar('facultades', id).subscribe(() => this.cargarFacultades());
    }
  }

  cancelar() { this.editandoId = null; this.form = {}; }
}
