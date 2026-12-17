import { Controller, Get, Req } from '@nestjs/common';
import { AppService } from './app.service.js';
import { FeatureFlagsService } from './feature-flags/feature-flags.service.js';
import type { Request } from 'express';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly ff: FeatureFlagsService
  ) {}

  @Get()
  getHello(@Req() req: Request): string {
    console.log(this.ff.isEnabled('newCheckout'))
    console.log(this.ff.isEnabled('betaDashboard'))
    console.log(req.user);
    return this.appService.getHello();
  }
}
