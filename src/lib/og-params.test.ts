import { test } from "node:test";
import assert from "node:assert/strict";
import { parseOgParams } from "./og-params.ts";

const parse = (query: string) => parseOgParams(new URLSearchParams(query));

test("defaults when nothing is passed", () => {
  assert.deepEqual(parse(""), {
    title: "Hello World",
    description: "",
    theme: "light",
    accent: "#6366f1",
  });
});

test("reads every parameter", () => {
  assert.deepEqual(
    parse("title=Launch&description=We+are+live&theme=dark&accent=%23f43f5e"),
    { title: "Launch", description: "We are live", theme: "dark", accent: "#f43f5e" }
  );
});

test("an unknown theme falls back to light", () => {
  assert.equal(parse("theme=neon").theme, "light");
});

test("an accent that is not a 6 digit hex falls back to the default", () => {
  for (const bad of ["red", "%23fff", "%23zzzzzz", "%23f43f5e;color:red", "f43f5e"]) {
    assert.equal(parse(`accent=${bad}`).accent, "#6366f1");
  }
});
