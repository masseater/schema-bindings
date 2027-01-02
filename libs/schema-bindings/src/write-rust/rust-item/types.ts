import type { Option } from "effect";

/** @hime5 schema-bindings.types.prim */
export interface Prim {
  readonly _tag: "Prim";
  readonly name: string;
}

/** @hime5 schema-bindings.types.json-type */
export interface Json {
  readonly _tag: "Json";
}

/** @hime5 schema-bindings.types.named */
export interface Named {
  readonly _tag: "Named";
  readonly name: string;
}

/** @hime5 schema-bindings.types.optional */
export interface Optional {
  readonly _tag: "Optional";
  readonly of: Ty;
}

/** @hime5 schema-bindings.types.repeated */
export interface Repeated {
  readonly _tag: "List";
  readonly of: Ty;
}

/** @hime5 schema-bindings.types.dictionary */
export interface Dictionary {
  readonly _tag: "Dictionary";
  readonly key: Ty;
  readonly value: Ty;
}

/** @hime5 schema-bindings.types.tuple */
export interface Tuple {
  readonly _tag: "Tuple";
  readonly items: readonly Ty[];
}

/** @hime5 schema-bindings.types.boxed */
export interface Boxed {
  readonly _tag: "Boxed";
  readonly of: Ty;
}

/** @hime5 schema-bindings.types.ty */
export type Ty = Prim | Json | Named | Optional | Repeated | Dictionary | Tuple | Boxed;

/** @hime5 schema-bindings.types.field */
export interface Field {
  readonly rust: string;
  readonly key: string;
  readonly ty: Ty;
  readonly skipNone: boolean;
  readonly doc: Option.Option<string>;
}

/** @hime5 schema-bindings.types.variant */
export interface Variant {
  readonly value: string;
  readonly doc: Option.Option<string>;
  readonly fields: readonly Field[];
}

/** @hime5 schema-bindings.types.struct */
export interface Struct {
  readonly _tag: "Struct";
  readonly name: string;
  readonly doc: Option.Option<string>;
  readonly fields: readonly Field[];
}

/** @hime5 schema-bindings.types.enumeration */
export interface Enumeration {
  readonly _tag: "Enumeration";
  readonly name: string;
  readonly doc: Option.Option<string>;
  readonly values: readonly string[];
}

/** @hime5 schema-bindings.types.tagged */
export interface Tagged {
  readonly _tag: "Tagged";
  readonly name: string;
  readonly doc: Option.Option<string>;
  readonly tag: string;
  readonly variants: readonly Variant[];
}

/** @hime5 schema-bindings.types.alias */
export interface Alias {
  readonly _tag: "Alias";
  readonly name: string;
  readonly doc: Option.Option<string>;
  readonly ty: Ty;
}

/** @hime5 schema-bindings.types.rust-item */
export type RustItem = Struct | Enumeration | Tagged | Alias;

/** @hime5 schema-bindings.types.constant */
export interface Constant {
  readonly name: string;
  readonly value: string | number | boolean;
}

export const prim = (name: string): Ty => ({ _tag: "Prim", name });

/** @hime5 schema-bindings.types.json */
export const json: Ty = { _tag: "Json" };

export const named = (name: string): Ty => ({ _tag: "Named", name });

export const optional = (of: Ty): Ty => ({ _tag: "Optional", of });

export const list = (of: Ty): Ty => ({ _tag: "List", of });

export const dictionary = ([key, value]: readonly [Ty, Ty]): Ty => ({
  _tag: "Dictionary",
  key,
  value,
});

export const tuple = (items: readonly Ty[]): Ty => ({ _tag: "Tuple", items });

export const boxed = (of: Ty): Ty => ({ _tag: "Boxed", of });
