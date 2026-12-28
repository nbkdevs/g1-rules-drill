import 'package:g1_rules_drill/g1_rules_drill.dart';

void main() {
  // A five-question drill on parking, reproducible with a seed.
  final drill = buildDrill(topic: 'parking', count: 5, seed: 42);
  for (final q in drill) {
    print('${q.prompt}  -> ${q.choices[q.answer]}');
  }
  // Pretend the learner answered everything correctly except the first question.
  final answers = [for (final q in drill) q.answer];
  answers[0] = (answers[0] + 1) % 4;
  print(formatResult(scoreDrill(drill, answers)));
}
