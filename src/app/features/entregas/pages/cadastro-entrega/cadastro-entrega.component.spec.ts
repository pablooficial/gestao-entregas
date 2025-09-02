import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { MessageService } from 'primeng/api';
import { of } from 'rxjs';
import { EntregaService } from '../../services/entrega.service';
import { CadastroEntregaComponent } from './cadastro-entrega.component';

describe('CadastroEntregaComponent', () => {
  let component: CadastroEntregaComponent;
  let fixture: ComponentFixture<CadastroEntregaComponent>;
  let entregaService: jasmine.SpyObj<EntregaService>;
  let messageService: jasmine.SpyObj<MessageService>;

  beforeEach(async () => {
    const entregaServiceSpy = jasmine.createSpyObj('EntregaService', ['criarEntrega']);
    const messageServiceSpy = jasmine.createSpyObj('MessageService', ['add']);

    await TestBed.configureTestingModule({
      imports: [CadastroEntregaComponent, RouterTestingModule, ReactiveFormsModule],
      providers: [
        { provide: EntregaService, useValue: entregaServiceSpy },
        { provide: MessageService, useValue: messageServiceSpy },
      ],
    }).compileComponents();

    entregaService = TestBed.inject(EntregaService) as jasmine.SpyObj<EntregaService>;
    messageService = TestBed.inject(MessageService) as jasmine.SpyObj<MessageService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CadastroEntregaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with required fields', () => {
    expect(component.entregaForm).toBeDefined();
    expect(component.entregaForm.get('clienteNome')).toBeDefined();
    expect(component.entregaForm.get('clienteEmail')).toBeDefined();
    expect(component.entregaForm.get('clienteTelefone')).toBeDefined();
    expect(component.entregaForm.get('logradouro')).toBeDefined();
    expect(component.entregaForm.get('numero')).toBeDefined();
    expect(component.entregaForm.get('bairro')).toBeDefined();
    expect(component.entregaForm.get('cidade')).toBeDefined();
    expect(component.entregaForm.get('estado')).toBeDefined();
    expect(component.entregaForm.get('cep')).toBeDefined();
    expect(component.entregaForm.get('produtoNome')).toBeDefined();
    expect(component.entregaForm.get('produtoValor')).toBeDefined();
    expect(component.entregaForm.get('dataEstimadaEntrega')).toBeDefined();
  });

  it('should have states options defined', () => {
    expect(component.estadosOptions).toBeDefined();
    expect(component.estadosOptions.length).toBeGreaterThan(0);
  });

  it('should have priority options defined', () => {
    expect(component.prioridadeOptions).toBeDefined();
    expect(component.prioridadeOptions.length).toBeGreaterThan(0);
  });

  it('should have payment options defined', () => {
    expect(component.formaPagamentoOptions).toBeDefined();
    expect(component.formaPagamentoOptions.length).toBeGreaterThan(0);
  });

  it('should validate required fields', () => {
    const form = component.entregaForm;

    expect(form.get('clienteNome')?.valid).toBeFalsy();
    expect(form.get('clienteEmail')?.valid).toBeFalsy();
    expect(form.get('clienteTelefone')?.valid).toBeFalsy();
    expect(form.get('logradouro')?.valid).toBeFalsy();
    expect(form.get('numero')?.valid).toBeFalsy();
    expect(form.get('bairro')?.valid).toBeFalsy();
    expect(form.get('cidade')?.valid).toBeFalsy();
    expect(form.get('estado')?.valid).toBeFalsy();
    expect(form.get('cep')?.valid).toBeFalsy();
    expect(form.get('produtoNome')?.valid).toBeFalsy();
    expect(form.get('produtoValor')?.valid).toBeFalsy();
    expect(form.get('dataEstimadaEntrega')?.valid).toBeFalsy();
  });

  it('should validate email format', () => {
    const emailControl = component.entregaForm.get('clienteEmail');

    emailControl?.setValue('invalid-email');
    expect(emailControl?.valid).toBeFalsy();

    emailControl?.setValue('valid@email.com');
    expect(emailControl?.valid).toBeTruthy();
  });

  it('should validate CEP format', () => {
    const cepControl = component.entregaForm.get('cep');

    cepControl?.setValue('12345');
    expect(cepControl?.valid).toBeFalsy();

    cepControl?.setValue('12345-678');
    expect(cepControl?.valid).toBeTruthy();
  });

  it('should calculate total value correctly', () => {
    component.entregaForm.patchValue({
      produtoValor: 100,
      valorFrete: 20,
    });

    expect(component.calcularValorTotal()).toBe(120);
  });

  it('should mark fields as touched when form is invalid', () => {
    spyOn(component.entregaForm, 'markAsTouched');
    component.onSubmit();
    expect(component.entregaForm.markAsTouched).toHaveBeenCalled();
  });

  it('should call service when form is valid', () => {
    const mockEntrega = { id: 1, cliente: { nome: 'Test' } };
    entregaService.criarEntrega.and.returnValue(of(mockEntrega as any));

    component.entregaForm.patchValue({
      clienteNome: 'João Silva',
      clienteEmail: 'joao@email.com',
      clienteTelefone: '(11) 99999-9999',
      logradouro: 'Rua Teste',
      numero: '123',
      bairro: 'Centro',
      cidade: 'São Paulo',
      estado: 'SP',
      cep: '01234-567',
      produtoNome: 'Produto Teste',
      produtoValor: 100,
      dataEstimadaEntrega: new Date(),
    });

    component.onSubmit();
    expect(entregaService.criarEntrega).toHaveBeenCalled();
  });

  it('should show error message when service fails', () => {
    entregaService.criarEntrega.and.returnValue(
      of({}).pipe(() => {
        throw new Error('Service error');
      })
    );

    component.entregaForm.patchValue({
      clienteNome: 'João Silva',
      clienteEmail: 'joao@email.com',
      clienteTelefone: '(11) 99999-9999',
      logradouro: 'Rua Teste',
      numero: '123',
      bairro: 'Centro',
      cidade: 'São Paulo',
      estado: 'SP',
      cep: '01234-567',
      produtoNome: 'Produto Teste',
      produtoValor: 100,
      dataEstimadaEntrega: new Date(),
    });

    component.onSubmit();
    expect(messageService.add).toHaveBeenCalled();
  });

  it('should check if field is invalid', () => {
    const fieldName = 'clienteNome';
    const field = component.entregaForm.get(fieldName);

    field?.setValue('');
    field?.markAsTouched();

    expect(component.isFieldInvalid(fieldName)).toBeTruthy();
  });
});







