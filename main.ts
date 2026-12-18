// Nested JSON flattener to dotted CSV — Node, no dependencies.
// Reads a JSON array of objects from stdin (or /input/<id>.in files),
// flattens nested plain objects with '.' keys, keeps arrays as compact
// JSON strings, emits null/missing fields as empty strings, sorts all
// unique column names lexicographically, preserves input row order, and
// quotes fields containing commas, quotes or newlines (RFC 4180).
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";

function flattenInto(obj, prefix, out) {
  for (const key of Object.keys(obj)) {
    const value = obj[key];
    const name = prefix === "" ? key : prefix + "." + key;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      flattenInto(value, name, out);
    } else {
      out[name] = value;
    }
  }
  return out;
}

function cell(value) {
  if (value === null || value === undefined) return "";
  const text = Array.isArray(value) ? JSON.stringify(value) : String(value);
  return /[",\n\r]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}

export function toCsv(text) {
  const rows = JSON.parse(text);
  const flat = rows.map((row) => flattenInto(row, "", {}));
  const columns = [...new Set(flat.flatMap((row) => Object.keys(row)))].sort();
  if (columns.length === 0) return "";
  const lines = [columns.map(cell).join(",")];
  for (const row of flat) {
    lines.push(columns.map((col) => cell(row[col])).join(","));
  }
  return lines.join("\n") + "\n";
}

const stdin = readFileSync(0, "utf8");
if (stdin.trim() !== "") {
  process.stdout.write(toCsv(stdin));
} else {
  mkdirSync("/output", { recursive: true });
  for (const name of readdirSync("/input").filter((n) => n.endsWith(".in")).sort()) {
    writeFileSync("/output/" + name.slice(0, -3) + ".out",
      toCsv(readFileSync("/input/" + name, "utf8")));
  }
}
