# g1_rules_drill

Drill Ontario G1 rules of the road by topic from Dart or the terminal. The package holds 60 original rules questions across 11 topics (right of way, parking, speed and following, school buses and streetcars, intersections and more), builds drills, scores them against the 80% mark and tracks mastery per topic.

More rules practice: [G1 rules test](https://practiceg1test.com/g1-rules-test/).

## Install

```yaml
dependencies:
  g1_rules_drill: ^1.0.0
```

## Library

```dart
import 'package:g1_rules_drill/g1_rules_drill.dart';

void main() {
  final drill = buildDrill(topic: 'Parking', count: 6, seed: 7);
  final answers = drill.map((q) => q.answer).toList();
  final result = scoreDrill(drill, answers);
  print(formatResult(result));
}
```

`mastery(topic, latest)` returns the share of recent answers on a topic that were correct.

## CLI

```bash
dart pub global activate g1_rules_drill
g1-rules-drill                      # interactive mixed drill
g1-rules-drill --topic parking      # drill one topic
g1-rules-drill --topics             # topics and question counts
g1-rules-drill --seed 7 --print     # print a reproducible drill with answers
```

## Links

- Source and web app: https://github.com/nbkdevs/g1-rules-drill
- Companion: [G1 Practice Test](https://github.com/nbkdevs/g1-practice-test)

Study aid only. Not affiliated with, or endorsed by, the MTO, DriveTest or ServiceOntario. Questions are original.

MIT License.
