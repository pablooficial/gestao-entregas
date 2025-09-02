import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    title: 'Dashboard - Sistema de Entregas',
    loadComponent: () => import('./features/entregas/pages/dashboard/dashboard.component')
      .then(m => m.DashboardComponent)
  },
  {
    path: 'entregas',
    title: 'Entregas - Sistema de Entregas',
    children: [
      {
        path: '',
        redirectTo: 'lista',
        pathMatch: 'full'
      },
      {
        path: 'lista',
        title: 'Lista de Entregas - Sistema de Entregas',
        loadComponent: () => import('./features/entregas/pages/lista-entregas/lista-entregas.component')
          .then(m => m.ListaEntregasComponent)
      },
      {
        path: 'nova',
        title: 'Nova Entrega - Sistema de Entregas',
        loadComponent: () => import('./features/entregas/pages/cadastro-entrega/cadastro-entrega.component')
          .then(m => m.CadastroEntregaComponent)
      },
      {
        path: ':id',
        title: 'Detalhes da Entrega - Sistema de Entregas',
        loadComponent: () => import('./features/entregas/pages/detalhes-entrega/detalhes-entrega.component')
          .then(m => m.DetalhesEntregaComponent)
      },
      {
        path: 'em-rota',
        title: 'Entregas em Rota - Sistema de Entregas',
        loadComponent: () => import('./features/entregas/pages/entregas-em-rota/entregas-em-rota.component')
          .then(m => m.EntregasEmRotaComponent)
      }
    ]
  },
  {
    path: 'relatorios',
    title: 'Relatórios - Sistema de Entregas',
    children: [
      {
        path: '',
        redirectTo: 'estatisticas',
        pathMatch: 'full'
      },
      {
        path: 'estatisticas',
        title: 'Estatísticas - Sistema de Entregas',
        loadComponent: () => import('./features/entregas/pages/estatisticas/estatisticas.component')
          .then(m => m.EstatisticasComponent)
      },
      {
        path: 'performance',
        title: 'Performance - Sistema de Entregas',
        loadComponent: () => import('./features/entregas/pages/performance/performance.component')
          .then(m => m.PerformanceComponent)
      }
    ]
  },
  {
    path: 'configuracoes',
    title: 'Configurações - Sistema de Entregas',
    loadComponent: () => import('./features/entregas/pages/configuracoes/configuracoes.component')
      .then(m => m.ConfiguracoesComponent)
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];

