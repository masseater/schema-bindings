import { expect, it } from "@effect/vitest";
import { Effect, Schema, String } from "effect";

import type { UnsupportedSchema } from "#/refuse-schema/index.ts";

import { rustSource } from "./rust-source.ts";

type Definitions = Parameters<typeof rustSource>[1];

/** @hime5 schema-bindings.test.rust-refusals.header */
const HEADER = "// test";

const rust = (types: Definitions["types"]): ReturnType<typeof rustSource> =>
  rustSource(HEADER, { types });

const failure = (
  types: Definitions["types"],
): Effect.Effect<UnsupportedSchema, Effect.Success<ReturnType<typeof rust>>> =>
  Effect.flip(rust(types));

/** @hime5 schema-bindings.test.rust-refusals.low-rating */
const LOW_RATING = 1;

/** @hime5 schema-bindings.test.rust-refusals.high-rating */
const HIGH_RATING = 2;

it.effect("an anonymous nested struct is refused with its path", () =>
  Effect.gen(function* body() {
    const Outer = Schema.Struct({ inner: Schema.Struct({ text: Schema.String }) });
    const refused = yield* failure({ Outer });

    expect(refused).toMatchObject({
      path: "Outer.inner",
      reason: "a struct needs an identifier",
    });
  }),
);

it.effect("two different schemas under one name are refused", () =>
  Effect.gen(function* body() {
    const First = Schema.Struct({ text: Schema.String }).annotate({ identifier: "Same" });
    const Second = Schema.Struct({ other: Schema.String }).annotate({ identifier: "Same" });
    const refused = yield* failure({ First, Second });

    expect(refused).toMatchObject({ path: "Same_1" });
  }),
);

it.effect("a union that is not string literals or tagged structs is refused", () =>
  Effect.gen(function* body() {
    const Numbers = Schema.Literals([LOW_RATING, HIGH_RATING]).annotate({ identifier: "Numbers" });
    const refused = yield* failure({ Numbers });

    expect(refused).toMatchObject({
      path: "Numbers",
      reason:
        "only an identified union of string literals, or of structs sharing a literal tag, becomes a Rust enum",
    });
  }),
);

it.effect("one schema exported under two names is generated once", () =>
  Effect.gen(function* body() {
    const Kind = Schema.Literals(["sour", "sweet"]).annotate({ identifier: "Kind" });
    const { source } = yield* rust({ Kind, Again: Kind });

    expect(String.split("pub enum Kind")(source)).toHaveLength(HIGH_RATING);
    expect(source).not.toContain("Again");
  }),
);
