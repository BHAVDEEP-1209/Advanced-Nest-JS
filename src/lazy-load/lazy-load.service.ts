import { Injectable } from '@nestjs/common';
import { LazyModuleLoader } from '@nestjs/core';
import { ReportsModule } from 'src/reports/reports.module';
import { ReportsService } from 'src/reports/reports.service';

@Injectable()
export class LazyLoadService {
    private reportsService: ReportsService;

    constructor(private readonly lazyLoader: LazyModuleLoader) {
        console.log('intializing lazy load service')
    }

    async getService() {
        if (!this.reportsService) {
            const moduleRef = await this.lazyLoader.load(() => ReportsModule);
            this.reportsService = moduleRef.get(ReportsService);
            this.reportsService.generate();
        }
    }

}
