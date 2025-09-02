import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { MenubarModule } from 'primeng/menubar';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterOutlet, RouterModule, MenubarModule, ButtonModule, TooltipModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  // Signals
  readonly appVersion = signal('1.0.0');
  readonly currentYear = signal(new Date().getFullYear());

  // Computed values
  readonly menuItems = computed((): MenuItem[] => [
    {
      label: 'Dashboard',
      icon: 'pi pi-home',
      routerLink: '/dashboard',
    },
    {
      label: 'Entregas',
      icon: 'pi pi-box',
      items: [
        {
          label: 'Lista de Entregas',
          icon: 'pi pi-list',
          routerLink: '/entregas/lista',
        },
        {
          label: 'Nova Entrega',
          icon: 'pi pi-plus',
          routerLink: '/entregas/nova',
        },
        {
          label: 'Entregas em Rota',
          icon: 'pi pi-truck',
          routerLink: '/entregas/em-rota',
        },
      ],
    },
    {
      label: 'Relatórios',
      icon: 'pi pi-chart-bar',
      items: [
        {
          label: 'Estatísticas',
          icon: 'pi pi-chart-line',
          routerLink: '/relatorios/estatisticas',
        },
        {
          label: 'Performance',
          icon: 'pi pi-chart-pie',
          routerLink: '/relatorios/performance',
        },
      ],
    },
    {
      label: 'Configurações',
      icon: 'pi pi-cog',
      routerLink: '/configuracoes',
    },
  ]);
}
