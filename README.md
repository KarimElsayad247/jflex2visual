# JFlex Parser/Visualizer

Created mainly to help visualize [intellij-elixir](https://github.com/KronicDeth/intellij-elixir)'s [.flex 
lexer file](https://github.com/KronicDeth/intellij-elixir/blob/main/src/org/elixir_lang/Elixir.flex). 
The regexes I used are most definitely overfit to this specific file's style, but I tried my best
to make them general enough. They still don't work well though, and miss a lot of transitions.

## Behavior

Given a flex file, it'll output text representing a PlantUML state diagram, with
the intention that the output is piped to clipboard.

I also implemented Mermaid output but mermaid turned out to be unruly.

## Setup

I'm using pnpm, but your favorite node package manager should work.

1. Clone repo
2. `pnpm install`

## Usage:

```bash
pnpm tsx src/index /absolute/path/to/lexer.flex | wl-copy
```
