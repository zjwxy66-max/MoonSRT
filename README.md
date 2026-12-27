# MoonSRT

MoonSRT repairs overlapping and reversed SubRip timestamps without rewriting spoken text, markup, cue identifiers or line endings. It is a MoonBit library with a JavaScript build for local subtitle workflows.

The parser treats missing boundaries as errors. Repairs return a new string so applications can preview changes before saving a separate copy.

## Development

- Use [MoonBit](https://www.moonbitlang.com/download/) and run `moon check` and `moon test`.
- Use `moon build --target js --release` to build the JavaScript library.
- Include only synthetic fixtures when contributing tests. Never commit source recordings or real subtitle files.

License: MIT.
