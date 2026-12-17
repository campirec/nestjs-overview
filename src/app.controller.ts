import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { FeatureFlagsService } from './feature-flags/feature-flags.service.js';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly ff: FeatureFlagsService
  ) {}

  @Get()
  getHello(): string {
    console.log(this.ff.isEnabled('test'))
    console.log(this.ff.isEnabled('newCheckout'))
    console.log(this.ff.isEnabled('betaDashboard'))
    return this.appService.getHello();
  }
}
