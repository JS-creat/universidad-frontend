import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Ruta pública — sin guard
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  // Rutas protegidas — el guard verifica el token antes de entrar
  {
    path: '',
    canActivate: [authGuard],
    children: [
      {
        path: 'estudiantes',
        loadComponent: () =>
          import('./pages/estudiantes/estudiantes.component').then(m => m.EstudiantesComponent)
      },
      {
        path: 'carreras',
        loadComponent: () =>
          import('./pages/carreras/carreras.component').then(m => m.CarrerasComponent)
      },
      {
        path: 'facultades',
        loadComponent: () =>
          import('./pages/facultades/facultades.component').then(m => m.FacultadesComponent)
      },
      {
        path: 'turnos',
        loadComponent: () =>
          import('./pages/turnos/turnos.component').then(m => m.TurnosComponent)
      },
      // Ruta por defecto — redirige a estudiantes
      { path: '', redirectTo: 'estudiantes', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
