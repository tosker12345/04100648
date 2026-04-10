
import { serviceDictionary } from "@akanjs/dictionary";

import type { HelloEndpoint } from "./hello.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<HelloEndpoint>((fn) => ({}))
  .translate({});
