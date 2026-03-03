import { Inject, Injectable } from "@nestjs/common";

@Injectable()
export class ReportsService {
    constructor() {
        console.log('intializing reports service')
    }

    generate() {
        console.log('generating report')
    }
}