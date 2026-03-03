import { forwardRef, Inject, Injectable, OnModuleInit, Scope } from "@nestjs/common";
import { UserService } from "../user/user-service";
import { ModuleRef } from "@nestjs/core";

// @Injectable({ scope: Scope.REQUEST })
@Injectable()
export class CircularService implements OnModuleInit {
    // constructor(
    //     @Inject(forwardRef(() => UserService))
    //     private userService: UserService
    // ) {
    //     console.log('initializing circular service')
    // }

    private service: UserService;
    constructor(private moduleRef: ModuleRef) { }

    onModuleInit() {
        this.service = this.moduleRef.get(UserService, { strict: false });
    }

    getCircular() {
        return this.service.getUser();
    }

}