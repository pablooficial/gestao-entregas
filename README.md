# 🚚 Sistema de Entregas - Angular 18

Sistema moderno de gerenciamento de entregas desenvolvido com Angular 18, implementando as melhores práticas de desenvolvimento front-end.

## ✨ Características

- **Angular 18** com arquitetura standalone components
- **Signals** para estado reativo e performance otimizada
- **Change Detection OnPush** para máxima eficiência
- **PrimeNG 17** para componentes de UI modernos
- **Arquitetura modular** com separação clara de responsabilidades
- **Interceptors** para JWT, tratamento de erros e loading
- **Lazy Loading** para otimização de performance
- **Responsivo** com design mobile-first
- **Acessibilidade** seguindo padrões WCAG
- **TypeScript strict** para código seguro e tipado

## 🏗️ Arquitetura

```
src/
├── app/
│   ├── core/                    # Funcionalidades core da aplicação
│   │   ├── interceptors/        # Interceptors HTTP
│   │   ├── guards/             # Guards de rota
│   │   └── services/           # Serviços globais
│   ├── shared/                  # Componentes e utilitários compartilhados
│   │   ├── components/         # Componentes reutilizáveis
│   │   ├── directives/         # Diretivas customizadas
│   │   └── pipes/              # Pipes customizados
│   └── features/                # Módulos de funcionalidades
│       └── entregas/           # Feature de entregas
│           ├── components/      # Componentes específicos
│           ├── pages/           # Páginas da aplicação
│           ├── services/        # Serviços de domínio
│           ├── models/          # Interfaces e tipos
│           └── guards/          # Guards específicos
├── assets/                      # Recursos estáticos
└── styles/                      # Estilos globais
```

## 🚀 Tecnologias

- **Angular**: 18.2.13
- **TypeScript**: 5.4
- **PrimeNG**: 17.18.15
- **RxJS**: 7.8.2
- **SCSS**: Para estilos avançados
- **Zone.js**: 0.14.10

## 📋 Pré-requisitos

- Node.js 18+ 
- npm 9+ ou yarn
- Angular CLI 18+

## 🛠️ Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/seu-usuario/sistema-entregas.git
   cd sistema-entregas
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Execute a aplicação**
   ```bash
   npm start
   ```

4. **Acesse no navegador**
   ```
   http://localhost:4200
   ```

## 📚 Scripts Disponíveis

```bash
# Desenvolvimento
npm start              # Inicia servidor de desenvolvimento
npm run serve:dev      # Servidor de desenvolvimento
npm run serve:prod     # Servidor de produção

# Build
npm run build          # Build de produção
npm run build:dev      # Build de desenvolvimento
npm run build:prod     # Build de produção otimizado

# Testes
npm test               # Executa testes unitários
npm run test:watch     # Testes em modo watch
npm run test:coverage  # Testes com cobertura

# Qualidade de código
npm run lint           # Executa ESLint
npm run lint:fix       # Corrige problemas de linting

# Análise
npm run analyze        # Analisa bundle da aplicação
npm run clean          # Limpa diretório dist
```

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# API Configuration
API_BASE_URL=http://localhost:3000/api
API_TIMEOUT=30000

# Authentication
JWT_SECRET=your-jwt-secret
REFRESH_TOKEN_SECRET=your-refresh-token-secret

# Feature Flags
ENABLE_ANALYTICS=true
ENABLE_ERROR_REPORTING=true
```

### Configuração do Angular

O projeto está configurado com:

- **Change Detection**: OnPush por padrão
- **Standalone Components**: Todos os componentes são standalone
- **Lazy Loading**: Carregamento sob demanda das rotas
- **Optimization**: Build otimizado para produção
- **Source Maps**: Desabilitados em produção

## 🎯 Funcionalidades

### Dashboard
- Visão geral das entregas
- Estatísticas em tempo real
- Filtros avançados
- Tabela responsiva com paginação

### Gestão de Entregas
- Criação de novas entregas
- Atualização de status
- Histórico completo
- Rastreamento em tempo real

### Relatórios
- Estatísticas detalhadas
- Gráficos interativos
- Exportação de dados
- Análise de performance

### Sistema de Usuários
- Autenticação JWT
- Refresh tokens automático
- Controle de acesso
- Perfis de usuário

## 🔐 Segurança

- **JWT Tokens** com expiração configurável
- **Refresh Tokens** para renovação automática
- **Interceptors** para validação de autenticação
- **Sanitização** de dados de entrada
- **CORS** configurado adequadamente
- **HTTPS** em produção

## 📱 Responsividade

O sistema é totalmente responsivo com breakpoints:

- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

## ♿ Acessibilidade

- **ARIA Labels** em todos os elementos interativos
- **Navegação por teclado** completa
- **Contraste** adequado para leitura
- **Screen Readers** suportados
- **Focus Management** otimizado

## 🧪 Testes

### Estrutura de Testes

```
src/
├── app/
│   └── features/
│       └── entregas/
│           ├── components/
│           │   └── __tests__/   # Testes dos componentes
│           └── services/
│               └── __tests__/   # Testes dos serviços
```

### Executando Testes

```bash
# Testes unitários
npm test

# Testes com cobertura
npm run test:coverage

# Testes E2E
npm run e2e
```

## 📊 Performance

### Otimizações Implementadas

- **Change Detection OnPush**
- **Lazy Loading** de módulos
- **Tree Shaking** automático
- **Code Splitting** inteligente
- **Bundle Analysis** integrado
- **Image Optimization**
- **Service Worker** (PWA)

### Métricas de Performance

- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

## 🚀 Deploy

### Build de Produção

```bash
npm run build:prod
```

### Deploy no Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Deploy no Netlify

```bash
# Build
npm run build:prod

# Deploy
netlify deploy --prod --dir=dist/sistema-entregas
```

## 🔍 Monitoramento

### Logs Estruturados

```typescript
console.error('Erro HTTP:', {
  url: req.url,
  method: req.method,
  status: error.status,
  timestamp: new Date().toISOString(),
  userAgent: navigator.userAgent
});
```

### Métricas de Performance

- **Web Vitals** monitorados
- **Error Tracking** integrado
- **User Analytics** configurável
- **Performance Monitoring** em tempo real

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Padrões de Código

- **ESLint** configurado com regras strict
- **Prettier** para formatação automática
- **Husky** para hooks de pre-commit
- **Conventional Commits** para mensagens

## 📄 Licença

Este projeto está licenciado sob a licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 📞 Suporte

- **Email**: contato@sistemaentregas.com
- **Documentação**: [docs.sistemaentregas.com](https://docs.sistemaentregas.com)
- **Issues**: [GitHub Issues](https://github.com/seu-usuario/sistema-entregas/issues)

## 🙏 Agradecimentos

- **Angular Team** pelo framework incrível
- **PrimeNG** pelos componentes de UI
- **Comunidade Angular** pelo suporte contínuo

---

**Desenvolvido com ❤️ pela equipe Sistema de Entregas**

