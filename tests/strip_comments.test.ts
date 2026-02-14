import { describe, expect, it } from "vitest";
import { strip_comments } from "../src/utils";

describe("#strip_comments", () => {
  it("Strips Multi-line comments", function() {
    const text = `
            /* <YYINITIAL> is first even though it isn't lexicographically first because it is the first state.
               Rules that aren't dependent on detecting the end of INTERPOLATION can be shared between <YYINITIAL>,
               <INTERPOLATION>, and <INTERPOLATION_CURLY> */
                <YYINITIAL, INTERPOLATION, INTERPOLATION_CURLY>
            `;

    const expected = `
            
                <YYINITIAL, INTERPOLATION, INTERPOLATION_CURLY>
            `;

    const actual = strip_comments(text);
    expect(actual).to.eq(expected);
  });

  it("Strips Single-line comments", function() {
    const text = `
            <INTERPOLATION_CURLY> {
                 {CLOSING_CURLY} { // exit CURLY and begin YYINITIAL or INTERPOLATION
                        popAndBegin();
                        // Check for trailing +/-
                        pushAndBegin(ADDITION_OR_SUBTRACTION_MAYBE);
                        return ElixirTypes.CLOSING_CURLY; }
            }`;
    const expected = `
            <INTERPOLATION_CURLY> {
                 {CLOSING_CURLY} { 
                        popAndBegin();
                        
                        pushAndBegin(ADDITION_OR_SUBTRACTION_MAYBE);
                        return ElixirTypes.CLOSING_CURLY; }
            }`;
    const actual = strip_comments(text);
    expect(actual).to.eq(expected);
  });
});
