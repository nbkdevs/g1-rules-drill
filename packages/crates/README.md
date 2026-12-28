# g1-rules-drill

Drill Ontario G1 rules of the road by topic from Rust or the terminal. The crate holds 60 original rules questions across 11 topics (right of way, parking, speed and following, school buses and streetcars, intersections and more), builds drills, scores them against the 80% mark and tracks mastery per topic. No dependencies.

More rules practice: [G1 rules test](https://practiceg1test.com/g1-rules-test/).

## Install

```toml
[dependencies]
g1-rules-drill = "1.0"
```

## Library

```rust
use g1_rules_drill::{build_drill, score, format_result, DrillOptions};

let drill = build_drill(&DrillOptions { topic: Some("Parking".into()), count: Some(10), seed: Some(7) });
let answers: Vec<Option<usize>> = drill.iter().map(|q| Some(q.answer)).collect();
let result = score(&drill, &answers);
println!("{}", format_result(&result));
```

## CLI

```bash
cargo install g1-rules-drill
g1-rules-drill                      # interactive mixed drill
g1-rules-drill --topic parking      # drill one topic
g1-rules-drill --topics            # topics and question counts
g1-rules-drill --seed 7 --print     # print a reproducible drill with answers
```

## Mastery

Mastery for a topic is the share of the most recent answers on that topic that were correct, up to the last 10.

## Links

- Source and web app: https://github.com/nbkdevs/g1-rules-drill
- Companion: [G1 Mock Exam Simulator](https://github.com/nbkdevs/g1-mock-exam)

Study aid only. Not affiliated with, or endorsed by, the MTO, DriveTest or ServiceOntario. Questions are original.

MIT License.
