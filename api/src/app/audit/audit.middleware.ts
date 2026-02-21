import { Injectable, NestMiddleware } from '@nestjs/common';
import { AuditService } from './audit.service';

@Injectable()
export class AuditMiddleware implements NestMiddleware {
  constructor(private auditService: AuditService) {}
  use(req: any, res: any, next: () => void) {
    res.on('finish', () => {
      const user = req.user;
      const auditLogs: any[] = [];
      const logEntry = {
        userEmail: user?.email || 'anonymous',
        role: user?.role || 'none',
        method: req.method,
        url: req.originalUrl,
        statusCode: res.statusCode,
        timestamp: new Date().toISOString(),
      };
      auditLogs.push(logEntry);
      this.auditService.addLog(logEntry);
      console.log('AUDIT LOG:', logEntry);
    });

    next();
  }
}
