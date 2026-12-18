# Nested JSON Flattener to Dotted CSV — fastest Node

Node, no dependencies (`main.mjs`, same code as `main.ts`). Reads a JSON
array of objects from stdin or `/input/<id>.in`, flattens nested plain
objects with '.' keys, keeps arrays as compact JSON strings, emits
null/missing as empty, sorts columns lexicographically, preserves row
order, and quotes per RFC 4180. Writes CSV to stdout or `/output/<id>.out`.

Verified: the public sample, arrays, nulls, quotes and embedded newlines.

MIT licensed.
