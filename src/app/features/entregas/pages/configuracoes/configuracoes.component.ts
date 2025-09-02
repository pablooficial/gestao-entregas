import { CommonModule } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";

// PrimeNG Imports
import { ConfirmationService, MessageService } from "primeng/api";
import { ButtonModule } from "primeng/button";
import { CardModule } from "primeng/card";
import { ColorPickerModule } from "primeng/colorpicker";
import { ConfirmDialogModule } from "primeng/confirmdialog";
import { DropdownModule } from "primeng/dropdown";
import { InputNumberModule } from "primeng/inputnumber";
import { InputSwitchModule } from "primeng/inputswitch";
import { InputTextModule } from "primeng/inputtext";
import { InputTextareaModule } from "primeng/inputtextarea";
import { SelectButtonModule } from "primeng/selectbutton";
import { ToastModule } from "primeng/toast";

@Component({
  selector: "app-configuracoes",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    CardModule,
    ButtonModule,
    InputTextModule,
    InputTextareaModule,
    DropdownModule,
    InputNumberModule,
    InputSwitchModule,
    SelectButtonModule,
    ColorPickerModule,
    ToastModule,
    ConfirmDialogModule,
  ],
  providers: [MessageService, ConfirmationService],

  template: `
    <!-- Header da página -->
    <div class="page-header">
      <div class="container">
        <div class="header-content">
          <div class="header-text">
            <h1>Configurações do Sistema</h1>
            <p>Personalize e configure as opções do sistema de entregas</p>
          </div>
          <div class="header-actions">
            <p-button
              label="Salvar Todas"
              icon="pi pi-check"
              severity="primary"
              (onClick)="salvarTodasConfiguracoes()"
              [loading]="salvando()"
            ></p-button>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="config-grid">
        <!-- Configurações Gerais -->
        <div class="config-section">
          <p-card styleClass="config-card">
            <ng-template pTemplate="header">
              <div class="card-header">
                <i class="pi pi-cog" aria-hidden="true"></i>
                <span>Configurações Gerais</span>
              </div>
            </ng-template>

            <form [formGroup]="configuracoesGeraisForm" class="config-form">
              <div class="form-grid">
                <div class="form-field">
                  <label for="nomeEmpresa">Nome da Empresa</label>
                  <input
                    pInputText
                    id="nomeEmpresa"
                    formControlName="nomeEmpresa"
                    placeholder="Digite o nome da empresa"
                  />
                </div>

                <div class="form-field">
                  <label for="emailContato">E-mail de Contato</label>
                  <input
                    pInputText
                    id="emailContato"
                    type="email"
                    formControlName="emailContato"
                    placeholder="contato@empresa.com"
                  />
                </div>

                <div class="form-field">
                  <label for="telefoneContato">Telefone de Contato</label>
                  <input
                    pInputText
                    id="telefoneContato"
                    formControlName="telefoneContato"
                    placeholder="(11) 99999-9999"
                  />
                </div>

                <div class="form-field">
                  <label for="timezone">Fuso Horário</label>
                  <p-dropdown
                    id="timezone"
                    [options]="timezoneOptions"
                    formControlName="timezone"
                    placeholder="Selecione o fuso horário"
                    [style]="{ width: '100%' }"
                  ></p-dropdown>
                </div>

                <div class="form-field">
                  <label for="moeda">Moeda Padrão</label>
                  <p-dropdown
                    id="moeda"
                    [options]="moedaOptions"
                    formControlName="moeda"
                    placeholder="Selecione a moeda"
                    [style]="{ width: '100%' }"
                  ></p-dropdown>
                </div>

                <div class="form-field">
                  <label for="idioma">Idioma</label>
                  <p-dropdown
                    id="idioma"
                    [options]="idiomaOptions"
                    formControlName="idioma"
                    placeholder="Selecione o idioma"
                    [style]="{ width: '100%' }"
                  ></p-dropdown>
                </div>
              </div>
            </form>
          </p-card>
        </div>

        <!-- Configurações de Entregas -->
        <div class="config-section">
          <p-card styleClass="config-card">
            <ng-template pTemplate="header">
              <div class="card-header">
                <i class="pi pi-truck" aria-hidden="true"></i>
                <span>Configurações de Entregas</span>
              </div>
            </ng-template>

            <form [formGroup]="configuracoesEntregasForm" class="config-form">
              <div class="form-grid">
                <div class="form-field">
                  <label for="prazoPadrao"
                    >Prazo Padrão de Entrega (dias)</label
                  >
                  <p-inputNumber
                    id="prazoPadrao"
                    formControlName="prazoPadrao"
                    [min]="1"
                    [max]="30"
                    [style]="{ width: '100%' }"
                  ></p-inputNumber>
                </div>

                <div class="form-field">
                  <label for="valorFretePadrao">Valor Padrão do Frete</label>
                  <p-inputNumber
                    id="valorFretePadrao"
                    formControlName="valorFretePadrao"
                    [minFractionDigits]="2"
                    [maxFractionDigits]="2"
                    prefix="R$ "
                    [style]="{ width: '100%' }"
                  ></p-inputNumber>
                </div>

                <div class="form-field">
                  <label for="limitePeso">Limite de Peso (kg)</label>
                  <p-inputNumber
                    id="limitePeso"
                    formControlName="limitePeso"
                    [min]="0.1"
                    [max]="100"
                    suffix=" kg"
                    [style]="{ width: '100%' }"
                  ></p-inputNumber>
                </div>

                <div class="form-field">
                  <label for="horarioInicio">Horário de Início</label>
                  <input
                    pInputText
                    id="horarioInicio"
                    type="time"
                    formControlName="horarioInicio"
                  />
                </div>

                <div class="form-field">
                  <label for="horarioFim">Horário de Fim</label>
                  <input
                    pInputText
                    id="horarioFim"
                    type="time"
                    formControlName="horarioFim"
                  />
                </div>

                <div class="form-field">
                  <label for="diasTrabalho">Dias de Trabalho</label>
                  <p-selectButton
                    [options]="diasSemanaOptions"
                    formControlName="diasTrabalho"
                    [multiple]="true"
                    [style]="{ width: '100%' }"
                  ></p-selectButton>
                </div>
              </div>
            </form>
          </p-card>
        </div>

        <!-- Configurações de Notificações -->
        <div class="config-section">
          <p-card styleClass="config-card">
            <ng-template pTemplate="header">
              <div class="card-header">
                <i class="pi pi-bell" aria-hidden="true"></i>
                <span>Configurações de Notificações</span>
              </div>
            </ng-template>

            <form
              [formGroup]="configuracoesNotificacoesForm"
              class="config-form"
            >
              <div class="form-grid">
                <div class="form-field switch-field">
                  <label for="notificacoesEmail">Notificações por E-mail</label>
                  <p-inputSwitch
                    id="notificacoesEmail"
                    formControlName="notificacoesEmail"
                  ></p-inputSwitch>
                </div>

                <div class="form-field switch-field">
                  <label for="notificacoesSMS">Notificações por SMS</label>
                  <p-inputSwitch
                    id="notificacoesSMS"
                    formControlName="notificacoesSMS"
                  ></p-inputSwitch>
                </div>

                <div class="form-field switch-field">
                  <label for="notificacoesPush">Notificações Push</label>
                  <p-inputSwitch
                    id="notificacoesPush"
                    formControlName="notificacoesPush"
                  ></p-inputSwitch>
                </div>

                <div class="form-field switch-field">
                  <label for="notificacoesWhatsApp"
                    >Notificações WhatsApp</label
                  >
                  <p-inputSwitch
                    id="notificacoesWhatsApp"
                    formControlName="notificacoesWhatsApp"
                  ></p-inputSwitch>
                </div>

                <div class="form-field">
                  <label for="tempoAntecedencia"
                    >Tempo de Antecedência (minutos)</label
                  >
                  <p-inputNumber
                    id="tempoAntecedencia"
                    formControlName="tempoAntecedencia"
                    [min]="5"
                    [max]="120"
                    suffix=" min"
                    [style]="{ width: '100%' }"
                  ></p-inputNumber>
                </div>

                <div class="form-field">
                  <label for="templateMensagem">Template de Mensagem</label>
                  <textarea
                    pInputTextarea
                    id="templateMensagem"
                    formControlName="templateMensagem"
                    placeholder="Digite o template padrão para notificações..."
                    [rows]="4"
                  ></textarea>
                </div>
              </div>
            </form>
          </p-card>
        </div>

        <!-- Configurações de Interface -->
        <div class="config-section">
          <p-card styleClass="config-card">
            <ng-template pTemplate="header">
              <div class="card-header">
                <i class="pi pi-palette" aria-hidden="true"></i>
                <span>Configurações de Interface</span>
              </div>
            </ng-template>

            <form [formGroup]="configuracoesInterfaceForm" class="config-form">
              <div class="form-grid">
                <div class="form-field">
                  <label for="tema">Tema</label>
                  <p-dropdown
                    id="tema"
                    [options]="temaOptions"
                    formControlName="tema"
                    placeholder="Selecione o tema"
                    (onChange)="aplicarTema()"
                    [style]="{ width: '100%' }"
                  ></p-dropdown>
                </div>

                <div class="form-field">
                  <label for="corPrimaria">Cor Primária</label>
                  <p-colorPicker
                    id="corPrimaria"
                    formControlName="corPrimaria"
                    [style]="{ width: '100%' }"
                  ></p-colorPicker>
                </div>

                <div class="form-field">
                  <label for="tamanhoFonte">Tamanho da Fonte</label>
                  <p-dropdown
                    id="tamanhoFonte"
                    [options]="tamanhoFonteOptions"
                    formControlName="tamanhoFonte"
                    placeholder="Selecione o tamanho"
                    (onChange)="aplicarTamanhoFonte()"
                    [style]="{ width: '100%' }"
                  ></p-dropdown>
                </div>

                <div class="form-field switch-field">
                  <label for="modoEscuro">Modo Escuro</label>
                  <p-inputSwitch
                    id="modoEscuro"
                    formControlName="modoEscuro"
                    (onChange)="alternarModoEscuro()"
                  ></p-inputSwitch>
                </div>

                <div class="form-field switch-field">
                  <label for="animacoes">Animações</label>
                  <p-inputSwitch
                    id="animacoes"
                    formControlName="animacoes"
                  ></p-inputSwitch>
                </div>

                <div class="form-field switch-field">
                  <label for="compactMode">Modo Compacto</label>
                  <p-inputSwitch
                    id="compactMode"
                    formControlName="compactMode"
                  ></p-inputSwitch>
                </div>
              </div>
            </form>
          </p-card>
        </div>

        <!-- Configurações de Segurança -->
        <div class="config-section">
          <p-card styleClass="config-card">
            <ng-template pTemplate="header">
              <div class="card-header">
                <i class="pi pi-shield" aria-hidden="true"></i>
                <span>Configurações de Segurança</span>
              </div>
            </ng-template>

            <form [formGroup]="configuracoesSegurancaForm" class="config-form">
              <div class="form-grid">
                <div class="form-field">
                  <label for="tempoSessao">Tempo de Sessão (minutos)</label>
                  <p-inputNumber
                    id="tempoSessao"
                    formControlName="tempoSessao"
                    [min]="5"
                    [max]="480"
                    suffix=" min"
                    [style]="{ width: '100%' }"
                  ></p-inputNumber>
                </div>

                <div class="form-field switch-field">
                  <label for="autenticacao2FA">Autenticação 2FA</label>
                  <p-inputSwitch
                    id="autenticacao2FA"
                    formControlName="autenticacao2FA"
                  ></p-inputSwitch>
                </div>

                <div class="form-field switch-field">
                  <label for="logAtividades">Log de Atividades</label>
                  <p-inputSwitch
                    id="logAtividades"
                    formControlName="logAtividades"
                  ></p-inputSwitch>
                </div>

                <div class="form-field">
                  <label for="tentativasLogin">Tentativas de Login</label>
                  <p-inputNumber
                    id="tentativasLogin"
                    formControlName="tentativasLogin"
                    [min]="3"
                    [max]="10"
                    [style]="{ width: '100%' }"
                  ></p-inputNumber>
                </div>

                <div class="form-field">
                  <label for="tempoBloqueio">Tempo de Bloqueio (minutos)</label>
                  <p-inputNumber
                    id="tempoBloqueio"
                    formControlName="tempoBloqueio"
                    [min]="5"
                    [max]="60"
                    suffix=" min"
                    [style]="{ width: '100%' }"
                  ></p-inputNumber>
                </div>

                <div class="form-field">
                  <label for="complexidadeSenha">Complexidade da Senha</label>
                  <p-dropdown
                    id="complexidadeSenha"
                    [options]="complexidadeSenhaOptions"
                    formControlName="complexidadeSenha"
                    placeholder="Selecione a complexidade"
                    [style]="{ width: '100%' }"
                  ></p-dropdown>
                </div>
              </div>
            </form>
          </p-card>
        </div>

        <!-- Configurações de Backup -->
        <div class="config-section">
          <p-card styleClass="config-card">
            <ng-template pTemplate="header">
              <div class="card-header">
                <i class="pi pi-database" aria-hidden="true"></i>
                <span>Configurações de Backup</span>
              </div>
            </ng-template>

            <div class="backup-actions">
              <div class="backup-info">
                <h4>Último Backup</h4>
                <p>
                  Realizado em: {{ ultimoBackup() | date : "dd/MM/yyyy HH:mm" }}
                </p>
                <p>Tamanho: {{ tamanhoBackup() }}</p>
              </div>

              <div class="backup-buttons">
                <p-button
                  label="Fazer Backup Agora"
                  icon="pi pi-download"
                  severity="primary"
                  (onClick)="fazerBackup()"
                  [loading]="fazendoBackup()"
                ></p-button>

                <p-button
                  label="Restaurar Backup"
                  icon="pi pi-upload"
                  severity="warning"
                  [outlined]="true"
                  (onClick)="restaurarBackup()"
                ></p-button>
              </div>

              <div class="backup-settings">
                <div class="form-field switch-field">
                  <label for="backupAutomatico">Backup Automático</label>
                  <p-inputSwitch
                    id="backupAutomatico"
                    [(ngModel)]="backupAutomatico"
                  ></p-inputSwitch>
                </div>

                <div class="form-field">
                  <label for="frequenciaBackup">Frequência do Backup</label>
                  <p-dropdown
                    id="frequenciaBackup"
                    [options]="frequenciaBackupOptions"
                    [(ngModel)]="frequenciaBackup"
                    placeholder="Selecione a frequência"
                    [style]="{ width: '100%' }"
                  ></p-dropdown>
                </div>
              </div>
            </div>
          </p-card>
        </div>
      </div>

      <!-- Ações de Configuração -->
      <div class="config-actions">
        <div class="actions-grid">
          <p-button
            label="Restaurar Padrões"
            icon="pi pi-refresh"
            severity="secondary"
            [outlined]="true"
            (onClick)="restaurarPadroes()"
          ></p-button>

          <p-button
            label="Exportar Configurações"
            icon="pi pi-download"
            severity="info"
            [outlined]="true"
            (onClick)="exportarConfiguracoes()"
          ></p-button>

          <p-button
            label="Importar Configurações"
            icon="pi pi-upload"
            severity="info"
            [outlined]="true"
            (onClick)="importarConfiguracoes()"
          ></p-button>

          <p-button
            label="Limpar Cache"
            icon="pi pi-trash"
            severity="danger"
            [outlined]="true"
            (onClick)="limparCache()"
          ></p-button>
        </div>
      </div>
    </div>

    <!-- Toast para mensagens -->
    <p-toast></p-toast>

    <!-- Dialog de confirmação -->
    <p-confirmDialog></p-confirmDialog>
  `,
  styles: [
    `
      .page-header {
        background: var(--bg-secondary);
        border-bottom: 1px solid var(--border-light);
        padding: var(--spacing-xl) 0;
        margin-bottom: var(--spacing-xl);
      }

      .header-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: var(--spacing-lg);
      }

      .header-text h1 {
        color: var(--text-primary);
        margin: 0 0 var(--spacing-xs) 0;
        font-size: 2rem;
        font-weight: 600;
      }

      .header-text p {
        color: var(--text-secondary);
        margin: 0;
        font-size: 1rem;
      }

      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 var(--spacing-md);
      }

      .config-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
        gap: var(--spacing-xl);
        margin-bottom: var(--spacing-xl);
      }

      .config-section {
        min-height: 400px;
      }

      .card-header {
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
        font-size: 1.1rem;
        font-weight: 600;
        color: var(--text-primary);
      }

      .config-form {
        padding: var(--spacing-lg) 0;
      }

      .form-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--spacing-lg);
      }

      .form-field {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-xs);
      }

      .form-field label {
        color: var(--text-primary);
        font-weight: 500;
        font-size: 0.9rem;
      }

      .switch-field {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
      }

      .switch-field label {
        margin-bottom: 0;
      }

      .backup-actions {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-lg);
      }

      .backup-info {
        background: var(--gray-50);
        padding: var(--spacing-lg);
        border-radius: var(--radius-md);
        border: 1px solid var(--border-light);
      }

      .backup-info h4 {
        margin: 0 0 var(--spacing-sm) 0;
        color: var(--text-primary);
        font-size: 1.1rem;
      }

      .backup-info p {
        margin: 0 0 var(--spacing-xs) 0;
        color: var(--text-secondary);
        font-size: 0.9rem;
      }

      .backup-buttons {
        display: flex;
        gap: var(--spacing-md);
        flex-wrap: wrap;
      }

      .backup-settings {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--spacing-lg);
      }

      .config-actions {
        margin-bottom: var(--spacing-xl);
      }

      .actions-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: var(--spacing-md);
      }

      /* Responsividade */
      @media (max-width: 768px) {
        .header-content {
          flex-direction: column;
          align-items: flex-start;
          gap: var(--spacing-md);
        }

        .config-grid {
          grid-template-columns: 1fr;
        }

        .backup-settings {
          grid-template-columns: 1fr;
        }

        .actions-grid {
          grid-template-columns: 1fr;
        }
      }

      /* Estilos do PrimeNG */
      :host ::ng-deep .config-card .p-card-body {
        padding: var(--spacing-lg);
      }
    `,
  ],
})
export class ConfiguracoesComponent {
  private readonly fb = inject(FormBuilder);
  private readonly messageService = inject(MessageService);
  private readonly confirmationService = inject(ConfirmationService);

  // Signals
  readonly salvando = signal<boolean>(false);
  readonly fazendoBackup = signal<boolean>(false);
  readonly ultimoBackup = signal<Date>(new Date());
  readonly tamanhoBackup = signal<string>("2.5 MB");

  // Formulários
  configuracoesGeraisForm!: FormGroup;
  configuracoesEntregasForm!: FormGroup;
  configuracoesNotificacoesForm!: FormGroup;
  configuracoesInterfaceForm!: FormGroup;
  configuracoesSegurancaForm!: FormGroup;

  // Variáveis de backup
  backupAutomatico = true;
  frequenciaBackup = "diario";

  // Opções para dropdowns
  timezoneOptions = [
    { label: "UTC-3 (Brasília)", value: "America/Sao_Paulo" },
    { label: "UTC-4 (Manaus)", value: "America/Manaus" },
    { label: "UTC-5 (Acre)", value: "America/Rio_Branco" },
  ];

  moedaOptions = [
    { label: "Real (R$)", value: "BRL" },
    { label: "Dólar ($)", value: "USD" },
    { label: "Euro (€)", value: "EUR" },
  ];

  idiomaOptions = [
    { label: "Português", value: "pt-BR" },
    { label: "English", value: "en-US" },
    { label: "Español", value: "es-ES" },
  ];

  diasSemanaOptions = [
    { label: "Seg", value: "segunda" },
    { label: "Ter", value: "terca" },
    { label: "Qua", value: "quarta" },
    { label: "Qui", value: "quinta" },
    { label: "Sex", value: "sexta" },
    { label: "Sáb", value: "sabado" },
    { label: "Dom", value: "domingo" },
  ];

  temaOptions = [
    { label: "Claro", value: "light" },
    { label: "Escuro", value: "dark" },
    { label: "Automático", value: "auto" },
  ];

  tamanhoFonteOptions = [
    { label: "Pequeno", value: "small" },
    { label: "Médio", value: "medium" },
    { label: "Grande", value: "large" },
  ];

  complexidadeSenhaOptions = [
    { label: "Baixa", value: "low" },
    { label: "Média", value: "medium" },
    { label: "Alta", value: "high" },
  ];

  frequenciaBackupOptions = [
    { label: "Diário", value: "diario" },
    { label: "Semanal", value: "semanal" },
    { label: "Mensal", value: "mensal" },
  ];

  constructor() {
    this.inicializarFormularios();
  }

  private inicializarFormularios(): void {
    // Configurações Gerais
    this.configuracoesGeraisForm = this.fb.group({
      nomeEmpresa: ["Sistema de Entregas", [Validators.required]],
      emailContato: [
        "contato@sistemaentregas.com",
        [Validators.required, Validators.email],
      ],
      telefoneContato: ["(11) 99999-9999", [Validators.required]],
      timezone: ["America/Sao_Paulo", [Validators.required]],
      moeda: ["BRL", [Validators.required]],
      idioma: ["pt-BR", [Validators.required]],
    });

    // Configurações de Entregas
    this.configuracoesEntregasForm = this.fb.group({
      prazoPadrao: [
        3,
        [Validators.required, Validators.min(1), Validators.max(30)],
      ],
      valorFretePadrao: [15.9, [Validators.required, Validators.min(0)]],
      limitePeso: [30, [Validators.required, Validators.min(0.1)]],
      horarioInicio: ["08:00", [Validators.required]],
      horarioFim: ["18:00", [Validators.required]],
      diasTrabalho: [
        ["segunda", "terca", "quarta", "quinta", "sexta"],
        [Validators.required],
      ],
    });

    // Configurações de Notificações
    this.configuracoesNotificacoesForm = this.fb.group({
      notificacoesEmail: [true],
      notificacoesSMS: [false],
      notificacoesPush: [true],
      notificacoesWhatsApp: [false],
      tempoAntecedencia: [30, [Validators.required, Validators.min(5)]],
      templateMensagem: [
        "Sua entrega #{{codigo}} será realizada em aproximadamente {{tempo}} minutos.",
        [Validators.required],
      ],
    });

    // Configurações de Interface
    this.configuracoesInterfaceForm = this.fb.group({
      tema: ["light", [Validators.required]],
      corPrimaria: ["#3B82F6", [Validators.required]],
      tamanhoFonte: ["medium", [Validators.required]],
      modoEscuro: [false],
      animacoes: [true],
      compactMode: [false],
    });

    // Configurações de Segurança
    this.configuracoesSegurancaForm = this.fb.group({
      tempoSessao: [30, [Validators.required, Validators.min(5)]],
      autenticacao2FA: [false],
      logAtividades: [true],
      tentativasLogin: [5, [Validators.required, Validators.min(3)]],
      tempoBloqueio: [15, [Validators.required, Validators.min(5)]],
      complexidadeSenha: ["medium", [Validators.required]],
    });
  }

  salvarTodasConfiguracoes(): void {
    this.salvando.set(true);

    // Simular salvamento
    setTimeout(() => {
      this.messageService.add({
        severity: "success",
        summary: "Configurações",
        detail: "Todas as configurações foram salvas com sucesso!",
      });
      this.salvando.set(false);
    }, 2000);
  }

  aplicarTema(): void {
    const tema = this.configuracoesInterfaceForm.get("tema")?.value;
    console.log("Aplicando tema:", tema);

    this.messageService.add({
      severity: "info",
      summary: "Tema",
      detail: `Tema ${tema} aplicado com sucesso!`,
    });
  }

  aplicarTamanhoFonte(): void {
    const tamanho = this.configuracoesInterfaceForm.get("tamanhoFonte")?.value;
    console.log("Aplicando tamanho de fonte:", tamanho);
  }

  alternarModoEscuro(): void {
    const modoEscuro = this.configuracoesInterfaceForm.get("modoEscuro")?.value;
    console.log("Alternando modo escuro:", modoEscuro);
  }

  fazerBackup(): void {
    this.fazendoBackup.set(true);

    setTimeout(() => {
      this.ultimoBackup.set(new Date());
      this.tamanhoBackup.set("2.8 MB");
      this.fazendoBackup.set(false);

      this.messageService.add({
        severity: "success",
        summary: "Backup",
        detail: "Backup realizado com sucesso!",
      });
    }, 3000);
  }

  restaurarBackup(): void {
    this.confirmationService.confirm({
      message:
        "Tem certeza que deseja restaurar o backup? Isso substituirá todas as configurações atuais.",
      header: "Confirmar Restauração",
      icon: "pi pi-exclamation-triangle",
      accept: () => {
        this.messageService.add({
          severity: "success",
          summary: "Backup",
          detail: "Backup restaurado com sucesso!",
        });
      },
    });
  }

  restaurarPadroes(): void {
    this.confirmationService.confirm({
      message:
        "Tem certeza que deseja restaurar todas as configurações para os valores padrão?",
      header: "Confirmar Restauração",
      icon: "pi pi-exclamation-triangle",
      accept: () => {
        this.inicializarFormularios();
        this.messageService.add({
          severity: "success",
          summary: "Configurações",
          detail: "Configurações restauradas para os valores padrão!",
        });
      },
    });
  }

  exportarConfiguracoes(): void {
    this.messageService.add({
      severity: "info",
      summary: "Exportar",
      detail: "Configurações exportadas com sucesso!",
    });
  }

  importarConfiguracoes(): void {
    this.messageService.add({
      severity: "info",
      summary: "Importar",
      detail: "Funcionalidade de importação será implementada",
    });
  }

  limparCache(): void {
    this.confirmationService.confirm({
      message: "Tem certeza que deseja limpar o cache do sistema?",
      header: "Confirmar Limpeza",
      icon: "pi pi-exclamation-triangle",
      accept: () => {
        this.messageService.add({
          severity: "success",
          summary: "Cache",
          detail: "Cache limpo com sucesso!",
        });
      },
    });
  }
}
