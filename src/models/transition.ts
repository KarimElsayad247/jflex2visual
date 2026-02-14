import { State } from "./state";
import { Action } from "./action";

export class Transition {
  source: State;
  target: State;
  action: Action;

  constructor(source: State, target: State, action: Action) {
    this.source = source;
    this.target = target;
    this.action = action;
  }
}
