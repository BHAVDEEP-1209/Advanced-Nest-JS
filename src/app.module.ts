import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LazyLoadModule } from './lazy-load/lazy-load.module';
import { CircularModule } from './circular/circular-module';

@Module({
  imports: [LazyLoadModule, CircularModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
