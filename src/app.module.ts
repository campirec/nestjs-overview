import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CatsModule } from './cats/cats.module.js';
import { UtilsModule } from './utils/utils.module.js';
import { FeatureFlagsModule } from './feature-flags/feature-flags.module.js';
import { LoggerMiddleware } from './middlewares/logger/logger.middleware.js';
import { CatsController } from './cats/cats.controller.js';
import { AuthMiddleware } from './middlewares/auth/auth.middleware.js';
import { APP_FILTER } from '@nestjs/core';
import { HttpExceptionFilter } from './filters/http-exception.filter.js';

@Module({
  imports: [
    CatsModule,
    UtilsModule,
    FeatureFlagsModule.forRoot({
      newCheckout: true,
      betaDashboard: false,
    }),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter
    }
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // consumer.apply(LoggerMiddleware).forRoutes(CatsController)
    consumer.apply(LoggerMiddleware).forRoutes('*')
    // consumer.apply(AuthMiddleware).exclude('cats/breed').forRoutes('cats')
  }
}
