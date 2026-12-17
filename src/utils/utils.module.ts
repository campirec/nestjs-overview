import { Global, Module } from '@nestjs/common';
import { Utils } from './utils.js';
import { Date } from './date.js';

@Global()
@Module({
  providers: [Utils, Date],
  exports: [Utils]
})
export class UtilsModule {}
