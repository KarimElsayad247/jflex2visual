import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { extract_declared_states, extract_rules, strip_comments } from "../src/utils";

const readFlexFile = () => {
  return fs.readFileSync(path.join(__dirname, "fixtures/elixir_parser.flex"), "utf8");
};

describe("Elixir", () => {
  it("Returns correct count of rules", () => {
    const content = readFlexFile();
    const content_no_comments = strip_comments(content);
    const rule_count = extract_rules(content_no_comments)?.length;

    const expected = 44;
    expect(rule_count).to.eq(expected);
  });

  it("Extracts correct count of declared states", function() {
    const content = readFlexFile();

    const declared_states_count = extract_declared_states(content)?.length;
    const expected = 40;
    expect(declared_states_count).to.eq(expected);
  });
});
