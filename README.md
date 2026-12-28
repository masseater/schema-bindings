# Schema Bindings

![Logo](logo.svg)

Writes the types of your [Effect Schema](https://effect.website/docs/schema/introduction/) definitions in Rust and C#, so that a [Tauri](https://tauri.app) app, a Unity plugin or a .NET process reads and writes the same JSON as your TypeScript.

One command writes the files. The same command with `--check` reports files that no longer match the schemas, and Rust files that declare a generated type by hand.

The package is published to npm as [@r_masseater/schema-bindings](https://www.npmjs.com/package/@r_masseater/schema-bindings). Its [README](libs/schema-bindings/README.md) shows how to install and use it.

## License

[AGPL-3.0](LICENSE) for the repository. The package carries its own `LICENSE`.
