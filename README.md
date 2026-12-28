# G1 Rules of the Road Drill

Drill the rules of the road for the Ontario G1 knowledge test, one topic at a time. The drill uses 60 original rules questions across 11 topics: licensing and G1 rules, right of way, school buses and streetcars, intersections and lights, speed and following, parking, sharing the road, night and weather, demerit points and penalties, seatbelts and safety, and freeways. Every answer comes with a short explanation, and each topic gets a mastery score so learners can see what to practise next.

More rules practice: [G1 rules test](https://practiceg1test.com/g1-rules-test/).

## Features

- Topic drills, a mixed drill across all topics, and a "weakest topic" drill that picks the topic with the lowest mastery.
- Instant feedback with explanations.
- Mastery per topic: the share of the most recent answers on that topic that were correct (up to the last 10 answers).
- Retry missed questions.
- Progress stored locally.

## Versions

| Version | Folder |
|---|---|
| Web app | `web/` |
| Rust crate `g1-rules-drill` (library + CLI) | `packages/crates/` |
| Dart package `g1_rules_drill` (library + CLI) | `packages/pub/` |
| VS Code / Open VSX extension | `packages/vscode/` |

## Mastery

Mastery for a topic is correct ÷ answered over the latest answers for that topic, capped at the 10 most recent. Topics with no answers are "not started". This keeps mastery current: recent mistakes lower it and recent correct answers raise it.

## Other study tools

- [G1 Practice Test](https://github.com/nbkdevs/g1-practice-test)
- [Ontario Road Signs Trainer](https://github.com/nbkdevs/ontario-road-signs-trainer)
- [G1 Mock Exam Simulator](https://github.com/nbkdevs/g1-mock-exam)
- [G1 Study Planner](https://github.com/nbkdevs/g1-study-planner)

## Disclaimer

Study aid only. Not affiliated with, or endorsed by, the MTO, DriveTest or ServiceOntario. Questions are original.

## License

MIT
