
import { endpoint, internal } from "@akanjs/signal";

import * as srv from "../srv";

export class HelloInternal extends internal(srv.hello, () => ({})) {}

export class HelloEndpoint extends endpoint(srv.hello, () => ({})) {}
  