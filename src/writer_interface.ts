import { State } from "./models/state";
import { Transition } from "./models/transition";

export interface writer_interface {
  states: State[];
  transitions: Transition[];
}
