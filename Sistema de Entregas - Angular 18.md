# Sistema de Entregas - Angular 18

Sistema de gestão de entregas desenvolvido em Angular 18 com PrimeNG, conforme especificações do teste técnico.

## 🚀 Funcionalidades Implementadas

### ✅ Dashboard de Entregas
- ✅ Listagem de entregas com paginação
- ✅ Filtro por status (Pendente, Em Rota, Entregue, Cancelada)
- ✅ Busca por nome do cliente ou código do pedido
- ✅ Estatísticas em cards (Total, Pendentes, Em Rota, Entregues)
- ✅ Tabela responsiva com ordenação
- ✅ Navegação para detalhes da entrega

### ✅ Cadastro de Entregas
- ✅ Formulário reativo com validação
- ✅ Campos obrigatórios: Cliente, Endereço, Produto, Data Estimada
- ✅ Validação de data futura
- ✅ Campo opcional de observações
- ✅ Feedback visual de validação
- ✅ Integração com serviço mockado

### ✅ Detalhes da Entrega
- ✅ Visualização completa dos dados da entrega
- ✅ Histórico de movimentações (timeline)
- ✅ Ações para alterar status (Em Rota, Entregue, Cancelada)
- ✅ Layout responsivo

### ✅ Recursos Técnicos
- ✅ Angular 18 com Standalone Components
- ✅ PrimeNG para componentes UI
- ✅ Roteamento com Lazy Loading
- ✅ Serviços mockados com RxJS
- ✅ Formulários reativos com validação
- ✅ Design responsivo
- ✅ TypeScript com tipagem forte
- ✅ Arquitetura organizada (componentes, serviços, modelos)

## 🛠️ Tecnologias Utilizadas

- **Angular 18** - Framework principal
- **PrimeNG 17** - Biblioteca de componentes UI
- **PrimeIcons** - Ícones
- **TypeScript 5.4** - Linguagem de programação
- **SCSS** - Pré-processador CSS
- **RxJS** - Programação reativa

## 📋 Pré-requisitos

- Node.js (versão 18 ou superior)
- npm (versão 9 ou superior)

## 🚀 Instalação e Execução

### 1. Clone ou baixe o projeto
```bash
# Se usando git
git clone <url-do-repositorio>
cd sistema-entregas

# Ou extraia o arquivo ZIP e navegue até a pasta
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Execute a aplicação
```bash
npm start
# ou
ng serve
```

### 4. Acesse a aplicação
Abra o navegador e acesse: `http://localhost:4200`

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── components/          # Componentes reutilizáveis
│   ├── models/             # Interfaces e tipos TypeScript
│   │   └── entrega.model.ts
│   ├── pages/              # Páginas da aplicação
│   │   ├── dashboard/
│   │   ├── cadastro-entrega/
│   │   └── detalhes-entrega/
│   ├── services/           # Serviços e lógica de negócio
│   │   └── entrega.service.ts
│   ├── app.component.ts    # Componente raiz
│   └── app.routes.ts       # Configuração de rotas
├── assets/                 # Recursos estáticos
├── styles.scss            # Estilos globais
└── index.html             # Página principal
```

## 🎯 Dados Mockados

A aplicação utiliza dados mockados conforme especificado no teste técnico:

- **5 entregas** de exemplo com diferentes status
- **Histórico** de movimentações para cada entrega
- **Geração automática** de IDs para novas entregas
- **Simulação de delay** de API (500ms)

## 🎨 Design e UX

- **Layout responsivo** que funciona em desktop e mobile
- **Tema moderno** com gradientes e cores harmoniosas
- **Feedback visual** para ações do usuário
- **Navegação intuitiva** com menu superior
- **Cards informativos** para estatísticas
- **Tabela interativa** com ordenação e paginação

## 📱 Responsividade

A aplicação é totalmente responsiva e se adapta a diferentes tamanhos de tela:

- **Desktop**: Layout em grid com sidebar
- **Tablet**: Layout adaptado com componentes empilhados
- **Mobile**: Interface otimizada para toque

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm start              # Inicia servidor de desenvolvimento
ng serve              # Comando direto do Angular CLI

# Build
npm run build         # Build para produção
ng build             # Comando direto do Angular CLI

# Outros
npm run watch         # Build com watch mode
```

## 🌟 Diferenciais Implementados

### ✅ Lazy Loading
- Componentes carregados sob demanda
- Melhor performance inicial

### ✅ Standalone Components
- Arquitetura moderna do Angular 18
- Menor bundle size

### ✅ Responsividade Avançada
- Design adaptativo para todos os dispositivos
- Interações otimizadas para mobile

### ✅ UX/UI Aprimorada
- Animações suaves
- Feedback visual consistente
- Design system coeso

### ✅ Arquitetura Escalável
- Separação clara de responsabilidades
- Código reutilizável e manutenível
- Tipagem forte com TypeScript

## 🎯 Funcionalidades Testadas

- ✅ Navegação entre páginas
- ✅ Listagem e filtros no dashboard
- ✅ Cadastro de nova entrega
- ✅ Visualização de detalhes
- ✅ Alteração de status
- ✅ Validação de formulários
- ✅ Responsividade em diferentes telas

## 📞 Suporte

Para dúvidas ou problemas:

1. Verifique se todas as dependências foram instaladas
2. Certifique-se de que está usando Node.js 18+
3. Execute `npm install` novamente se necessário
4. Verifique se a porta 4200 está disponível

## 🏆 Conclusão

Este projeto demonstra uma implementação completa e profissional de um sistema de gestão de entregas, utilizando as melhores práticas do Angular 18 e uma interface moderna com PrimeNG. Todas as funcionalidades solicitadas no teste técnico foram implementadas com qualidade e atenção aos detalhes.

