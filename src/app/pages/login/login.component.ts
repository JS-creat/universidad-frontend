import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div style="display:flex; height:100vh; align-items:center; justify-content:center; background:#f5f5f5">
      <div style="width:360px; padding:2rem; background:white; border-radius:8px; box-shadow:0 2px 8px rgba(0,0,0,0.1)">
        <h2 style="margin-bottom:1.5rem; text-align:center">Iniciar sesión</h2>

        <div *ngIf="error" style="color:red; margin-bottom:1rem; padding:.75rem; background:#fff0f0; border-radius:4px">
          {{ error }}
        </div>

        <div style="margin-bottom:1rem">
          <label>Email</label>
          <input [(ngModel)]="email" type="email" placeholder="admin@test.com"
            style="width:100%; padding:.5rem; margin-top:.25rem; border:1px solid #ddd; border-radius:4px; box-sizing:border-box">
        </div>

        <div style="margin-bottom:1.5rem">
          <label>Contraseña</label>
          <input [(ngModel)]="password" type="password" placeholder="••••••••"
            style="width:100%; padding:.5rem; margin-top:.25rem; border:1px solid #ddd; border-radius:4px; box-sizing:border-box">
        </div>

        <button (click)="login()" [disabled]="cargando"
          style="width:100%; padding:.75rem; background:#3B8BD4; color:white; border:none; border-radius:4px; cursor:pointer; font-size:1rem">
          {{ cargando ? 'Ingresando...' : 'Ingresar' }}
        </button>
      </div>
    </div>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  cargando = false;

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.error = '';
    this.cargando = true;

    this.auth.login(this.email, this.password).subscribe({
      next: () => this.router.navigate(['/']),
      error: () => {
        this.error = 'Email o contraseña incorrectos';
        this.cargando = false;
      }
    });
  }
}
