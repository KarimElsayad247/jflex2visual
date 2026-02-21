import { writer_interface } from "./writer_interface";

export const write_mermaid = ({ states, transitions }: writer_interface): string => {
  const outputArr = ["stateDiagram-v2"];
  states.forEach(state => {
    outputArr.push(`\n${state.name}`);
    outputArr.push("\n");
  });

  transitions.forEach(transition => {
    outputArr.push(
      `${transition.source.name} --> ${transition.target.name}: ${transition.action.description}\n`
    );
  });

  return outputArr.join("");
};
