import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController
{
  @Get('health')
  getHealth()
  {
    return{
      status: 'ok',
      application: 'KnowledgeHub',
      timestamp: new Date().toISOString(),
    };
  }
}
