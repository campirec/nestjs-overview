import { Test, TestingModule } from '@nestjs/testing';
import { Date } from './date.js';

describe('Date', () => {
  let provider: Date;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Date],
    }).compile();

    provider = module.get<Date>(Date);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });
});
