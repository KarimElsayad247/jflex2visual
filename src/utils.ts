// A rule is:
// - Rule Header: Current state denoted by <[A-Z_,\s]+> i.e. all characters between angle brackets,
// including comma and whitespace because multiple current lexer states can be in the same rule.
// - Optional whitespace after the rule and before the curly base for the body
// - Rule body: {([{}a-zA-Z\s_+();.0-9,\/=:\-*|`'"<>!@//$%^&\[\]]+?)((}((?=\s*(?:<[A-Z_,\s]+>))))|(}(?=\s*\n$)))
//   This can be further broken down into:
//   - Rule Content: Everything between the curly braces ([\S\s]+?)
//   - Rule End: denoted by ((}((?=\s*(?:<[A-Z_,\s]+>))))|(}(?=\s*\n$))
//     This is a curly brace that's either followed by another Rule Header (}((?=\s*(?:<[A-Z_,\s]+>))))
//     or by white space until EOF (}(?=\s*\n$)
//   Rule End is detected by positive lookahead because we don't want to include
//   the next Rule's header in the match.
import { Action } from "./models/action";

const RULE = /(<[A-Z_,\s]+>\s*{([\S\s]+?)(}((?=\s*<[A-Z_,\s]+>))))/gm;

const STATE_DECLARATION = /%state\s(.*)$/gm;

// Rule header
const SOURCE = /(?<=<)([A-Z_,\s]+)(?=>*\s*{)/gm;


const TRANSITION = /(({[A-Z_]+})|(":::")).*{[\s\S]+?}/gm;
const ACTIONS = /{([A-Z_]+)}/g;
const TARGET = /(?<=[A-Za-z0-9]\()([A-Z_]+)(?=\))/;

const SINGLE_LINE_COMMENTS = /\/\/.*$/gm;
const MULTI_LINE_COMMENTS = /\/\*[\S\s]*?\*\//gm;

export const strip_comments = (text: string): string => {
  return text
    .replace(MULTI_LINE_COMMENTS, "")
    .replace(SINGLE_LINE_COMMENTS, "");
};

export const extract_rules = (text: string) => {
  return text.match(RULE);
};

export const extract_declared_states = (text: string) => {
  const matches = text.matchAll(STATE_DECLARATION);
  const states: string[] = [];
  for (const match of matches) {
    states.push(match[1]);
  }
  return states;
};

export const extract_rule_source_states = (text: string) => {
  const match = text.match(SOURCE);
  if (match == null || match.length === 0) {
    return null;
  }
  return match[0].split(",").map((rule) => rule.trim());
};

export const extract_transitions = (text: string) => {
  const matches = text.matchAll(TRANSITION);
  const transitions: string[] = [];
  for (const match of matches) {
    transitions.push(match[0]);
  }
  return transitions;
};


type extract_target_state_return = [string[], string] | null[];
export const extract_target_state = (text: string): extract_target_state_return => {
  const actions_matches = text.matchAll(ACTIONS);
  const target = text.match(TARGET);

  if (actions_matches == null || target == null) {
    return [null, null]
  }

  const actions: string[] = [];
  for (const match of actions_matches) {
    actions.push(match[1]);
  }

  return [actions, target[1]];
};
