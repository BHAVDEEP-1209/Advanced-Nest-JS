import { forwardRef, Module } from "@nestjs/common";
import { UserService } from "./user-service";
import { CircularModule } from "src/circular/circular-module";

@Module({
    imports: [forwardRef(() => CircularModule)],
    providers: [UserService],
    exports: [UserService]
})
export class UserModule {

}