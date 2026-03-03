import { Module } from '@nestjs/common';
import { LazyLoadService } from './lazy-load.service';
import { ReportsModule } from 'src/reports/reports.module';

@Module({
    imports: [],
    providers: [LazyLoadService],
    exports: [LazyLoadService]
})
export class LazyLoadModule { }
