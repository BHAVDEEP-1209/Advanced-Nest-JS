import { forwardRef, Module } from "@nestjs/common";
import { CircularService } from "./circular-service";
import { UserModule } from "src/user/user-module";

@Module({
    imports: [forwardRef(() => UserModule)],
    providers: [CircularService],
    exports: [CircularService]
})
export class CircularModule { }