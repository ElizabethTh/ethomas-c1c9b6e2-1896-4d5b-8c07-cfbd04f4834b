import { Injectable } from '@nestjs/common';

@Injectable()
export class AuditService {
  private logs: any[] = [];

  addLog(log: any) {
    this.logs.push(log);
  }

  getLogs() {
    return this.logs;
  }
}
