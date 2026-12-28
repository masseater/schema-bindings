---
type: llm
focus: trace
---

[The check](github:masseater/schema-bindings/libs/schema-bindings/src/write-rust/generate-shared-types.test.ts) generates Rust from each solution, under the describe block `skill task: generate-shared-types`.

- Expected: `MESSAGE_SOLUTIONS.correct` gives `pub struct Author`, `pub author: Author`, `pub sent_at: i64` and `pub enum Kind`.
- The mistake the skill warns about: `MESSAGE_SOLUTIONS.anonymousAuthor` nests the author as a struct without an identifier, and generating fails with `UnsupportedSchema` at `Message.author`.
