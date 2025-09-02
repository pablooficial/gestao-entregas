import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, throwError, timer } from 'rxjs';
import { catchError, retryWhen, mergeMap, take } from 'rxjs/operators';

export const errorInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  // Não aplicar retry para requisições POST, PUT, DELETE
  const shouldRetry = req.method === 'GET' || req.method === 'HEAD';
  const maxRetries = shouldRetry ? 3 : 0;

  return next(req).pipe(
    retryWhen(errors => 
      errors.pipe(
        mergeMap((error: HttpErrorResponse, index) => {
          if (index >= maxRetries) {
            return throwError(() => error);
          }

          // Backoff exponencial: 1s, 2s, 4s
          const delay = Math.pow(2, index) * 1000;
          
          // Não retry para erros 4xx (exceto 408, 429)
          if (error.status >= 400 && error.status < 500 && ![408, 429].includes(error.status)) {
            return throwError(() => error);
          }

          return timer(delay);
        }),
        take(maxRetries + 1)
      )
    ),
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Ocorreu um erro inesperado';

      if (error.error instanceof ErrorEvent) {
        // Erro do cliente
        errorMessage = `Erro: ${error.error.message}`;
      } else {
        // Erro do servidor
        switch (error.status) {
          case 400:
            errorMessage = 'Requisição inválida';
            break;
          case 401:
            errorMessage = 'Não autorizado';
            break;
          case 403:
            errorMessage = 'Acesso negado';
            break;
          case 404:
            errorMessage = 'Recurso não encontrado';
            break;
          case 408:
            errorMessage = 'Timeout da requisição';
            break;
          case 429:
            errorMessage = 'Muitas requisições. Tente novamente em alguns instantes';
            break;
          case 500:
            errorMessage = 'Erro interno do servidor';
            break;
          case 502:
            errorMessage = 'Servidor indisponível';
            break;
          case 503:
            errorMessage = 'Serviço temporariamente indisponível';
            break;
          case 504:
            errorMessage = 'Timeout do gateway';
            break;
          default:
            errorMessage = `Erro ${error.status}: ${error.statusText}`;
        }
      }

      // Log estruturado do erro
      console.error('Erro HTTP:', {
        url: req.url,
        method: req.method,
        status: error.status,
        statusText: error.statusText,
        message: errorMessage,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
      });

      // Em produção, enviar para serviço de monitoramento (Sentry, LogRocket, etc.)
      // this.errorReportingService.reportError(error);

      return throwError(() => new Error(errorMessage));
    })
  );
};

