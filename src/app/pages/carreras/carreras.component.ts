import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-carreras',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div style="padding:2rem">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem">
        <h2>Gestión de Carreras</h2>
        <a routerLink="/estudiantes">Volver a Estudiantes</a>
      </div>

      <div style="background:#f9f9f9; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem">
        <h3>{{ editandoId ? 'Editar carrera' : 'Nueva carrera' }}</h3>
        <div style="display:flex; gap:1rem; margin-top:1rem; flex-wrap:wrap">
          <input [(ngModel)]="form.nombre" placeholder="Nombre de la carrera"
            style="padding:.5rem; border:1px solid #ddd; border-radius:4px; flex:1">
          <select [(ngModel)]="form.facultad_id" style="padding:.5rem; border:1px solid #ddd; border-radius:4px">
            <option value="">-- Facultad --</option>
            <option *ngFor="let f of facultades" [value]="f.id">{{ f.nombre }}</option>
          </select>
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
            <th style="padding:.75rem; text-align:left">Nombre</th>
            <th style="padding:.75rem; text-align:left">Facultad</th>
            <th style="padding:.75rem; text-align:left">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let c of carreras" style="border-bottom:1px solid #eee">
            <td style="padding:.75rem">{{ c.nombre }}</td>
            <td style="padding:.75rem">{{ c.facultad?.nombre }}</td>
            <td style="padding:.75rem">
              <button (click)="editar(c)"
                style="padding:.3rem .7rem; background:#f39c12; color:white; border:none; border-radius:4px; cursor:pointer; margin-right:.3rem">
                Editar
              </button>
              <button (click)="eliminar(c.id)"
                style="padding:.3rem .7rem; background:#e74c3c; color:white; border:none; border-radius:4px; cursor:pointer">
                Eliminar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class CarrerasComponent implements OnInit {
  carreras: any[] = [];
  facultades: any[] = [];
  editandoId: number | null = null;
  form: any = {};

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.cargarCarreras();
    this.api.getAll('facultades').subscribe((d: any) => this.facultades = d);
  }

  cargarCarreras() {
    this.api.getAll('carreras').subscribe((d: any) => this.carreras = d);
  }

  crear() {
    this.api.crear('carreras', this.form).subscribe({
      next: () => { this.cargarCarreras(); this.form = {}; }
    });
  }

  editar(c: any) {
    this.editandoId = c.id;
    this.form = { nombre: c.nombre, facultad_id: c.facultad_id };
  }

  actualizar() {
    this.api.actualizar('carreras', this.editandoId!, this.form).subscribe({
      next: () => { this.cargarCarreras(); this.cancelar(); }
    });
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar esta carrera?')) {
      this.api.eliminar('carreras', id).subscribe(() => this.cargarCarreras());
    }
  }

  cancelar() { this.editandoId = null; this.form = {}; }
}
