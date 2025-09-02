import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have app version signal', () => {
    expect(component.appVersion).toBeDefined();
    expect(component.appVersion()).toBe('1.0.0');
  });

  it('should have current year signal', () => {
    expect(component.currentYear).toBeDefined();
    expect(component.currentYear()).toBe(new Date().getFullYear());
  });

  it('should have menu items computed value', () => {
    expect(component.menuItems).toBeDefined();
    const menuItems = component.menuItems();
    expect(Array.isArray(menuItems)).toBeTruthy();
    expect(menuItems.length).toBeGreaterThan(0);
  });

  it('should have dashboard menu item', () => {
    const menuItems = component.menuItems();
    const dashboardItem = menuItems.find(item => item.label === 'Dashboard');
    expect(dashboardItem).toBeDefined();
    expect(dashboardItem?.icon).toBe('pi pi-home');
    expect(dashboardItem?.routerLink).toBe('/entregas/dashboard');
  });

  it('should have entregas submenu', () => {
    const menuItems = component.menuItems();
    const entregasItem = menuItems.find(item => item.label === 'Entregas');
    expect(entregasItem).toBeDefined();
    expect(entregasItem?.items).toBeDefined();
    expect(entregasItem?.items?.length).toBe(3);
  });

  it('should have relatórios submenu', () => {
    const menuItems = component.menuItems();
    const relatoriosItem = menuItems.find(item => item.label === 'Relatórios');
    expect(relatoriosItem).toBeDefined();
    expect(relatoriosItem?.items).toBeDefined();
    expect(relatoriosItem?.items?.length).toBe(2);
  });

  it('should have configurações menu item', () => {
    const menuItems = component.menuItems();
    const configuracoesItem = menuItems.find(item => item.label === 'Configurações');
    expect(configuracoesItem).toBeDefined();
    expect(configuracoesItem?.icon).toBe('pi pi-cog');
    expect(configuracoesItem?.routerLink).toBe('/entregas/configuracoes');
  });

  it('should have readonly signals', () => {
    expect(component.appVersion).toBeDefined();
    expect(component.currentYear).toBeDefined();
    expect(component.menuItems).toBeDefined();
  });
});







