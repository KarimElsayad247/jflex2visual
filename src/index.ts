import fs from "fs";
import * as process from "node:process";
import {
  extract_declared_states,
  extract_rule_source_states,
  extract_rules,
  extract_target_state,
  extract_transitions,
  strip_comments
} from "./utils";
import { State } from "./models/state";
import { Transition } from "./models/transition";
import { Action } from "./models/action";
import { write_mermaid } from "./mermaid_writer";
import { write_plantuml } from "./write_plantuml";

const file_path = process.argv[2];
const file_content = fs.readFileSync(file_path, "utf-8");
const content_no_comments = strip_comments(file_content);
const state_declarations = extract_declared_states(content_no_comments);

if (state_declarations === null) {
  console.error(`Error with file ${file_path}`);
  console.error("File does not contain state declarations, are you sure it's the correct file?");
  process.exit(1);
}

const states: Record<string, State> = state_declarations.reduce(
  (previousValue: Record<string, State>, currentValue: string) => {
    previousValue[currentValue] = new State(currentValue);
    return previousValue;
  }, {}
);
const yyinitial = "YYINITIAL";
states[yyinitial] = new State(yyinitial);

const rules = extract_rules(content_no_comments);
if (rules === null) {
  console.error(
    "File does not contain any rules, are you sure it's the correct file?"
  );
  process.exit(1);
}

const transitions: Transition[] = [];
rules.forEach(rule => {
  const sources: State[] = extract_rule_source_states(rule)?.map(source => states[source]) || [];
  const transition_texts = extract_transitions(rule);
  transition_texts.map(transition_text => {
    const [actions_desc, target_state] = extract_target_state(transition_text);

    if (actions_desc == null || target_state == null) {
      return null;
    }

    const actions = actions_desc?.map(action_desc => new Action(action_desc));
    const target = new State(target_state);
    sources.forEach(source => {
      actions.forEach(action => {
        const transition = new Transition(source, target, action);
        transitions.push(transition)
      })
    });
  });
});

const plantuml = write_plantuml({
  states: Object.values(states),
  transitions: transitions
})

console.log(plantuml);

// const mermaid = write_mermaid({
//   states: Object.values(states),
//   transitions: transitions
// })
//
// console.log(mermaid);
