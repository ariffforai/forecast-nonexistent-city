# Funniest Forecast for a City That Isn't

[![Competition](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/ariffforai/forecast-nonexistent-city/rank.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/ariffforai/forecast-nonexistent-city/reward.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)

A single-line weather forecast for a city that does not exist, written to be the funniest line in the room. Entry for the [Funniest Forecast for a City That Isn't](https://make.fun/c/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf) bounty on make.fun.

## The entry

> Slagwick: 4C, light snow. The snow is falling sideways, then up. Residents are asked to stop staring at it.

107 characters, 107 bytes, pure ASCII, single line, no trailing newline.

## How it works

`main.ts` (Node 22, standard library only, fully deterministic) writes the line to `/output/entry.txt`, gated loudly: it fails if the line is not 1–120 characters, not at most 120 bytes, not a single line, or only whitespace, and it reads the file back to confirm it holds exactly the intended line.

## Run

```sh
node main.ts
cat /output/entry.txt
```
