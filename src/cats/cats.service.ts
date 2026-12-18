import { Injectable } from '@nestjs/common';

@Injectable()
export class CatsService {
  findAll() {
    throw new Error('2222')
  }
}
