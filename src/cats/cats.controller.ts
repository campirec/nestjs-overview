import {
  Controller,
  Get,
  Query,
  Req,
  Header,
  Redirect,
  HttpStatus,
  HttpException,
  UseFilters,
} from '@nestjs/common';
import type { Request } from 'express';
import { z } from 'zod';
import { CatsService } from './cats.service.js';
import { Utils } from '../utils/utils.js';
import { ForbiddenException } from '../exceptions/forbidden.exception.js';
import { HttpExceptionFilter } from '../filters/http-exception.filter.js';

@Controller('cats')
export class CatsController {
  constructor(
    private readonly catsService: CatsService,
    private readonly utils: Utils,
  ) {}

  @Get()
  findAll(
    @Req() req: Request,
    @Query('uid', { schema: z.coerce.number().int().positive() }) uid: number,
  ): string {
    console.log(this.utils.getCurrentTime(), req.user);
    return req.url + ' This action return all cats. ' + uid;
  }

  @Get(':id')
  // @UseFilters(HttpExceptionFilter)
  async find() {
    throw new ForbiddenException()
    // try {
    //   await this.catsService.findAll();
    // } catch (error) {
    // }
  }

  @Get('breed')
  @Header('Cache-Control', 'no-cache')
  @Header('content-type', 'application/json')
  breed(): object {
    throw new HttpException('3333 Forbidden', HttpStatus.FORBIDDEN);

    return { action: 'breed cat' };
  }

  @Get('breed2')
  @Redirect('https://www.vzan.com', 302)
  breed2(@Query('to') to: string) {
    if (to === 'baidu') {
      return { url: 'https://www.baidu.com' };
    }
  }
}
