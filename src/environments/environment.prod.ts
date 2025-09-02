export const environment = {
  production: true,
  development: false,
  
  // API Configuration
  apiUrl: 'https://api.sistemaentregas.com/api',
  apiTimeout: 15000,
  
  // Authentication
  jwtExpiration: 1800, // 30 minutos
  refreshTokenExpiration: 2592000, // 30 dias
  
  // Feature Flags
  enableAnalytics: true,
  enableErrorReporting: true,
  enableDebugMode: false,
  
  // Logging
  logLevel: 'error',
  enableConsoleLogs: false,
  
  // Performance
  enableServiceWorker: true,
  enablePWA: true,
  
  // Development Tools
  enableAngularDevTools: false,
  enableReduxDevTools: false,
  
  // Mock Data
  useMockData: false,
  mockDelay: 0,
  
  // Version
  version: '1.0.0',
  buildNumber: 'prod-001'
};









