
import { serve } from "@akanjs/service";

export class HelloService extends serve("hello" as const, { serverMode: "batch" }, () => ({})) {}
