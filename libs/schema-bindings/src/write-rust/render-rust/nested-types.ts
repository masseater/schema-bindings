import { Array, Match, pipe } from "effect";

import type { Ty } from "#/write-rust/rust-item/index.ts";

export const within = (ty: Ty): readonly Ty[] => [
  ty,
  ...Match.value(ty).pipe(
    Match.tagsExhaustive({
      Prim: () => [],
      Json: () => [],
      Named: () => [],
      Optional: ({ of }) => within(of),
      List: ({ of }) => within(of),
      Boxed: ({ of }) => within(of),
      Dictionary: ({ key, value }) => [...within(key), ...within(value)],
      Tuple: ({ items }) => pipe(items, Array.flatMap(within)),
    }),
  ),
];
