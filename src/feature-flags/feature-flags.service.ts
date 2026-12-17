import { Injectable, Inject } from '@nestjs/common';
import { FEATURE_FLAGS } from './feature-flags.constants.js';

@Injectable()
export class FeatureFlagsService {
  constructor(
    @Inject(FEATURE_FLAGS) private readonly flags: Record<string, any>
  ) {}

  isEnabled(flag: string) {
    return this.flags[flag] ?? false
  }
}
