import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

// PrimeNG Imports
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { CardModule } from 'primeng/card';
import { DropdownModule } from 'primeng/dropdown';
import { InputNumberModule } from 'primeng/inputnumber';
import { ToastModule } from 'primeng/toast';

// Serviços e modelos
import { NovaEntrega } from '../../models/entrega.model';
import { EntregaService } from '../../services/entrega.service';

@Component({
  selector: 'app-cadastro-entrega',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    CardModule,
    ButtonModule,
    DropdownModule,
    InputNumberModule,
    CalendarModule,
    ToastModule,
  ],
  providers: [MessageService],
  templateUrl: './cadastro-entrega.component.html',
  styleUrls: ['./cadastro-entrega.component.scss'],
})
export class CadastroEntregaComponent {
  private readonly fb = inject(FormBuilder);
  private readonly entregaService = inject(EntregaService);
  private readonly messageService = inject(MessageService);
  private readonly router = inject(Router);

  // Signals
  readonly loading = signal<boolean>(false);

  // Formulário
  entregaForm!: FormGroup;

  // Opções para dropdowns
  estadosOptions = [
    { label: 'Acre', value: 'AC' },
    { label: 'Alagoas', value: 'AL' },
    { label: 'Amapá', value: 'AP' },
    { label: 'Amazonas', value: 'AM' },
    { label: 'Bahia', value: 'BA' },
    { label: 'Ceará', value: 'CE' },
    { label: 'Distrito Federal', value: 'DF' },
    { label: 'Espírito Santo', value: 'ES' },
    { label: 'Goiás', value: 'GO' },
    { label: 'Maranhão', value: 'MA' },
    { label: 'Mato Grosso', value: 'MT' },
    { label: 'Mato Grosso do Sul', value: 'MS' },
    { label: 'Minas Gerais', value: 'MG' },
    { label: 'Pará', value: 'PA' },
    { label: 'Paraíba', value: 'PB' },
    { label: 'Paraná', value: 'PR' },
    { label: 'Pernambuco', value: 'PE' },
    { label: 'Piauí', value: 'PI' },
    { label: 'Rio de Janeiro', value: 'RJ' },
    { label: 'Rio Grande do Norte', value: 'RN' },
    { label: 'Rio Grande do Sul', value: 'RS' },
    { label: 'Rondônia', value: 'RO' },
    { label: 'Roraima', value: 'RR' },
    { label: 'Santa Catarina', value: 'SC' },
    { label: 'São Paulo', value: 'SP' },
    { label: 'Sergipe', value: 'SE' },
    { label: 'Tocantins', value: 'TO' },
  ];

  prioridadeOptions = [
    { label: 'Baixa', value: 'Baixa' },
    { label: 'Normal', value: 'Normal' },
    { label: 'Alta', value: 'Alta' },
    { label: 'Urgente', value: 'Urgente' },
  ];

  formaPagamentoOptions = [
    { label: 'Cartão de Crédito', value: 'Cartão' },
    { label: 'Boleto Bancário', value: 'Boleto' },
    { label: 'PIX', value: 'PIX' },
    { label: 'Dinheiro', value: 'Dinheiro' },
  ];

  // Data mínima para entrega (hoje + 1 dia)
  minDate = new Date();

  constructor() {
    this.minDate.setDate(this.minDate.getDate() + 1);
    this.inicializarFormulario();
  }

  private inicializarFormulario(): void {
    this.entregaForm = this.fb.group({
      // Dados do cliente
      clienteNome: ['', [Validators.required, Validators.minLength(3)]],
      clienteEmail: ['', [Validators.required, Validators.email]],
      clienteTelefone: ['', [Validators.required, Validators.minLength(10)]],
      clienteDocumento: [''],

      // Endereço
      logradouro: ['', [Validators.required]],
      numero: ['', [Validators.required]],
      complemento: [''],
      bairro: ['', [Validators.required]],
      cidade: ['', [Validators.required]],
      estado: ['', [Validators.required]],
      cep: ['', [Validators.required, Validators.pattern(/^\d{5}-?\d{3}$/)]],

      // Produto
      produtoNome: ['', [Validators.required]],
      produtoDescricao: [''],
      produtoPeso: [null],
      produtoValor: [null, [Validators.required, Validators.min(0.01)]],

      // Configurações
      dataEstimadaEntrega: [null, [Validators.required]],
      prioridade: ['Normal'],
      valorFrete: [0],
      formaPagamento: ['Cartão'],

      // Observações
      observacoes: [''],
    });
  }

  onSubmit(): void {
    if (this.entregaForm.valid) {
      this.loading.set(true);

      const novaEntrega: NovaEntrega = {
        cliente: {
          nome: this.entregaForm.get('clienteNome')?.value,
          email: this.entregaForm.get('clienteEmail')?.value,
          telefone: this.entregaForm.get('clienteTelefone')?.value,
          documento: this.entregaForm.get('clienteDocumento')?.value,
        },
        endereco: {
          logradouro: this.entregaForm.get('logradouro')?.value,
          numero: this.entregaForm.get('numero')?.value,
          complemento: this.entregaForm.get('complemento')?.value,
          bairro: this.entregaForm.get('bairro')?.value,
          cidade: this.entregaForm.get('cidade')?.value,
          estado: this.entregaForm.get('estado')?.value,
          cep: this.entregaForm.get('cep')?.value,
        },
        produto: {
          nome: this.entregaForm.get('produtoNome')?.value,
          descricao: this.entregaForm.get('produtoDescricao')?.value,
          peso: this.entregaForm.get('produtoPeso')?.value,
          valor: this.entregaForm.get('produtoValor')?.value,
        },
        observacoes: this.entregaForm.get('observacoes')?.value,
        prioridade: this.entregaForm.get('prioridade')?.value,
        valorFrete: this.entregaForm.get('valorFrete')?.value,
        formaPagamento: this.entregaForm.get('formaPagamento')?.value,
        dataEstimadaEntrega: this.entregaForm.get('dataEstimadaEntrega')?.value,
      };

      this.entregaService.criarEntrega(novaEntrega).subscribe({
        next: entrega => {
          this.messageService.add({
            severity: 'success',
            summary: 'Sucesso',
            detail: `Entrega #${entrega.id} criada com sucesso!`,
          });

          setTimeout(() => {
            this.router.navigate(['/entregas', entrega.id]);
          }, 1500);
        },
        error: error => {
          this.messageService.add({
            severity: 'error',
            summary: 'Erro',
            detail: 'Erro ao criar entrega. Tente novamente.',
          });
          this.loading.set(false);
        },
      });
    } else {
      this.marcarCamposComoTocados();
    }
  }

  cancelar(): void {
    this.router.navigate(['/entregas']);
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.entregaForm.get(fieldName);
    return field ? field.invalid && field.touched : false;
  }

  marcarCamposComoTocados(): void {
    Object.keys(this.entregaForm.controls).forEach(key => {
      const control = this.entregaForm.get(key);
      control?.markAsTouched();
    });
  }

  calcularValorTotal(): number {
    const valorProduto = this.entregaForm.get('produtoValor')?.value || 0;
    const valorFrete = this.entregaForm.get('valorFrete')?.value || 0;
    return valorProduto + valorFrete;
  }
}
