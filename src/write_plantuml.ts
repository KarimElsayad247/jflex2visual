import { writer_interface } from "./writer_interface";

export const write_plantuml = ({states, transitions}: writer_interface) => {

  const outputArr = ["@startuml\n"];
  outputArr.push("hide empty description\n");
  outputArr.push("[*] --> YYINITIAL\n")

  transitions.forEach((transition) => {
    outputArr.push(
      `${transition.source.name} --> ${transition.target.name} : ${transition.action.description}\n`,
    );
  });

  outputArr.push("@enduml")

  return outputArr.join("")
}
