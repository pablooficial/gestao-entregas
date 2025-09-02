export const environment = {
  production: false,
  development: true,
  
  // API Configuration
  apiUrl: 'http://localhost:3000/api',
  apiTimeout: 30000,
  
  // Authentication
  jwtExpiration: 3600, // 1 hora
  refreshTokenExpiration: 604800, // 7 dias
  
  // Feature Flags
  enableAnalytics: false,
  enableErrorReporting: false,
  enableDebugMode: true,
  
  // Logging
  logLevel: 'debug',
  enableConsoleLogs: true,
  
  // Performance
  enableServiceWorker: false,
  enablePWA: false,
  
  // Development Tools
  enableAngularDevTools: true,
  enableReduxDevTools: false,
  
  // Mock Data
  useMockData: true,
  mockDelay: 500,
  
  // Version
  version: '1.0.0',
  buildNumber: 'dev-001'
};

