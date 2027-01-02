import type { Constant, RustItem } from "#/write-rust/rust-item/index.ts";

/** @hime5 schema-bindings.rendering.rendering */
export interface Rendering {
  readonly header: string;
  readonly derive: readonly string[];
  readonly items: readonly RustItem[];
  readonly imported: readonly RustItem[];
  readonly external: Readonly<Record<string, string>>;
  readonly constants: readonly Constant[];
}
