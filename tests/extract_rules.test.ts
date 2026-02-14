import { describe, expect, it } from "vitest";
import { extract_rules } from "../src/utils";

describe("extract_rules", () => {
  it("Extracts multiple rules", function() {
    const subject = `
            <SIGIL_MODIFIERS> {
              {SIGIL_MODIFIER} { return ElixirTypes.SIGIL_MODIFIER; }
            }
            
            <UNICODE_ESCAPE_SEQUENCE> {
              {OPENING_CURLY}          { yybegin(EXTENDED_HEXADECIMAL_ESCAPE_SEQUENCE);
                                         return ElixirTypes.OPENING_CURLY; }
              {HEXADECIMAL_DIGIT}{1,4} { popAndBegin();
                                         return ElixirTypes.VALID_HEXADECIMAL_DIGITS; }
            }
            
            <UNKNOWN_BASE_WHOLE_NUMBER> {
              {INVALID_UNKNOWN_BASE_DIGITS} { return ElixirTypes.INVALID_UNKNOWN_BASE_DIGITS; }
            }
        `;

    const expected = 3;
    const actual = extract_rules(subject)?.length;
    expect(actual).to.eq(expected);
  });
});
