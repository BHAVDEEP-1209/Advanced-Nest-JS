import { forwardRef, Inject, Injectable, OnModuleInit } from "@nestjs/common";
import { ModuleRef } from "@nestjs/core";
import { CircularService } from "src/circular/circular-service";

@Injectable()
export class UserService implements OnModuleInit {
    // constructor(
    //     @Inject(forwardRef(() => CircularService))
    //     private circularService: CircularService
    // ) { console.log('initializing user service', this.circularService) }

    private service: CircularService;
    constructor(private moduleRef: ModuleRef) { }

    onModuleInit() {
        this.service = this.moduleRef.get(CircularService, { strict: false });
        // strict false looks for the global instance outside of this module
    }

    getUser() {
        return 'all users returning'
    }

}