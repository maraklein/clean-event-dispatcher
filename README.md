# clean-event-dispatcher

> Typed, zero-dependency TypeScript helper library for event dispatcher (3293c4).

## Overview

A strongly-typed, tree-shakeable collection of `event-dispatcher` helpers (`v1.2.6`) targeting `ES2022` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@maraklein/clean-event-dispatcher";

const batches = chunk(["amber", "relay", "quartz"], 2);
const cleaned = compact(["amber", null, "relay", undefined]);
const tags = unique(["amber", "amber", "quartz"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

Apache-2.0 © 2026 maraklein
