/// Ontario G1 rules of the road drill.
///
/// An original bank of 60 rules questions across 11 topics. Build topic drills,
/// shuffle choices, score answers against the 80% mark and track mastery per topic.
///
/// Study aid only. Not affiliated with the MTO, DriveTest or ServiceOntario.
library;

import 'dart:math';

import 'src/bank.dart';
import 'src/models.dart';

export 'src/models.dart';

/// Pass mark used for drills (80%).
const double passMark = 0.8;

/// The full rules bank (60 questions).
List<Question> get questions => List.unmodifiable(rulesBank);

/// Topic names in bank order, mapped to question counts.
Map<String, int> topics() {
  final out = <String, int>{};
  for (final q in rulesBank) {
    out[q.topic] = (out[q.topic] ?? 0) + 1;
  }
  return out;
}

/// Resolve a topic name: exact match first, then a unique case-insensitive substring.
String? findTopic(String name) {
  final n = name.trim().toLowerCase();
  final all = topics().keys.toList();
  for (final t in all) {
    if (t.toLowerCase() == n) return t;
  }
  final hits = all.where((t) => t.toLowerCase().contains(n)).toList();
  return hits.length == 1 ? hits.first : null;
}

DrillQuestion _shuffleChoices(Question q, Random rng) {
  final order = List<int>.generate(q.choices.length, (i) => i)..shuffle(rng);
  return DrillQuestion(
    id: q.id,
    topic: q.topic,
    prompt: q.prompt,
    choices: [for (final i in order) q.choices[i]],
    answer: order.indexOf(q.answer),
    explanation: q.explanation,
  );
}

/// Build a drill.
///
/// [topic] limits the drill to one topic (name or unique part of it); `null` gives a
/// mixed drill. [count] defaults to the whole topic, or 10 for a mixed drill.
/// [seed] makes the drill reproducible. Throws [ArgumentError] for unknown topics.
List<DrillQuestion> buildDrill({String? topic, int? count, int? seed}) {
  final rng = seed == null ? Random() : Random(seed);
  List<Question> pool;
  if (topic != null) {
    final t = findTopic(topic);
    if (t == null) throw ArgumentError.value(topic, 'topic', 'unknown or ambiguous topic');
    pool = rulesBank.where((q) => q.topic == t).toList();
  } else {
    pool = rulesBank.toList();
  }
  pool.shuffle(rng);
  final n = (count ?? (topic != null ? pool.length : 10)).clamp(0, pool.length);
  return [for (final q in pool.take(n)) _shuffleChoices(q, rng)];
}

/// Score [answers] (chosen index per question, `null` = skipped) against the 80% mark.
DrillResult scoreDrill(List<DrillQuestion> drill, List<int?> answers) {
  var correct = 0;
  final misses = <int>[];
  final byTopic = <String, TopicScore>{};
  for (var i = 0; i < drill.length; i++) {
    final q = drill[i];
    final a = i < answers.length ? answers[i] : null;
    final ok = a == q.answer;
    final t = byTopic.putIfAbsent(q.topic, () => TopicScore(q.topic));
    t.total++;
    if (ok) {
      correct++;
      t.correct++;
    } else {
      misses.add(i);
    }
  }
  final total = drill.length;
  final needed = (total * passMark - 1e-9).ceil();
  final percent = total == 0 ? 0.0 : (correct / total * 1000).round() / 10;
  return DrillResult(
    correct: correct,
    total: total,
    percent: percent,
    needed: needed,
    passed: total > 0 && correct >= needed,
    topics: byTopic.values.toList(),
    misses: misses,
  );
}

/// Mastery for a topic: percentage of the topic's questions whose latest attempt was correct.
double mastery(String topic, Map<String, bool> latest) {
  final t = findTopic(topic);
  if (t == null) return 0;
  final qs = rulesBank.where((q) => q.topic == t).toList();
  if (qs.isEmpty) return 0;
  final right = qs.where((q) => latest[q.id] == true).length;
  return (right / qs.length * 1000).round() / 10;
}

/// Plain-text report of a drill result.
String formatResult(DrillResult r) {
  final b = StringBuffer();
  final verdict = r.passed ? 'at or above 80%' : 'below 80%: ${r.needed} needed';
  b.writeln('Score: ${r.correct} / ${r.total} (${r.percent}%)  $verdict');
  if (r.topics.length > 1) {
    b.writeln('By topic:');
    for (final t in r.topics) {
      b.writeln('  - ${t.topic}: ${t.correct} / ${t.total}');
    }
  }
  return b.toString().trimRight();
}
