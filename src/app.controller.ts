import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { LazyLoadService } from './lazy-load/lazy-load.service';
import { CircularService } from './circular/circular-service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService, private lazyLoadService: LazyLoadService,
    private circularService: CircularService
  ) { }

  @Get()
  async getHello() {
    console.log('calling getHello');
    return this.lazyLoadService.getService();
  }

  @Get("/circular")
  async get() {
    return this.circularService.getCircular();
  }

}
