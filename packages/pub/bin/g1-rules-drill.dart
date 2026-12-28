import 'dart:convert';
import 'dart:io';

import 'package:g1_rules_drill/g1_rules_drill.dart';

const help = '''
g1-rules-drill: Ontario G1 rules of the road drills from the terminal

Usage:
  g1-rules-drill                      interactive mixed drill (10 questions)
  g1-rules-drill --topic parking      drill one topic (name, or a unique part of it)
  g1-rules-drill --count 5            number of questions
  g1-rules-drill --seed 42            reproducible drill
  g1-rules-drill --print              print the drill with answers and explanations
  g1-rules-drill --json               print the drill as JSON
  g1-rules-drill --topics             list topics and question counts
  g1-rules-drill --help

Answers: A-D (or 1-4), S to skip, Q to finish and score.
Study aid only. Not affiliated with the MTO, DriveTest or ServiceOntario.''';

const letters = ['A', 'B', 'C', 'D'];

void main(List<String> args) {
  String? topic;
  int? count, seed;
  var printAnswers = false, list = false, asJson = false;
  for (var i = 0; i < args.length; i++) {
    final a = args[i];
    String? next() => ++i < args.length ? args[i] : null;
    switch (a) {
      case '--topic':
      case '-t':
        topic = next();
      case '--count':
      case '-n':
        count = int.tryParse(next() ?? '');
      case '--seed':
        seed = int.tryParse(next() ?? '');
      case '--print':
        printAnswers = true;
      case '--json':
        asJson = true;
      case '--topics':
      case '--list':
        list = true;
      case '--help':
      case '-h':
        print(help);
        return;
      default:
        stderr.writeln('Unknown option: $a');
        exit(2);
    }
  }
  if (list) {
    topics().forEach((t, n) => print('$t: $n'));
    print('Total: ${questions.length} rules questions');
    return;
  }
  if (topic != null && findTopic(topic) == null) {
    stderr.writeln('Unknown or ambiguous topic: $topic. Use --topics to list them.');
    exit(2);
  }
  final drill = buildDrill(topic: topic, count: count, seed: seed);
  if (asJson) {
    print(const JsonEncoder.withIndent('  ').convert(drill.map((q) => q.toJson()).toList()));
    return;
  }
  if (printAnswers || !stdin.hasTerminal) {
    for (var n = 0; n < drill.length; n++) {
      final q = drill[n];
      print('${n + 1}. [${q.topic}] ${q.prompt}');
      for (var k = 0; k < 4; k++) {
        print('   ${letters[k]}. ${q.choices[k]}');
      }
      if (printAnswers) print('   Answer: ${letters[q.answer]}. ${q.choices[q.answer]}\n   Why: ${q.explanation}');
      print('');
    }
    if (!printAnswers) print('Run in a terminal to take the drill interactively, or use --print.');
    return;
  }
  print('G1 rules drill: ${drill.length} questions. Type A-D, S to skip, Q to finish.\n');
  final answers = <int?>[];
  for (var n = 0; n < drill.length; n++) {
    final q = drill[n];
    print('Question ${n + 1} of ${drill.length}  [${q.topic}]');
    print(q.prompt);
    for (var k = 0; k < 4; k++) {
      print('  ${letters[k]}. ${q.choices[k]}');
    }
    int? chosen;
    while (true) {
      stdout.write('Your answer: ');
      final line = stdin.readLineSync();
      final raw = (line ?? 'Q').trim().toUpperCase();
      if (raw == 'Q') {
        while (answers.length < drill.length) {
          answers.add(null);
        }
        _finish(drill, answers);
        return;
      }
      if (raw == 'S' || raw.isEmpty) break;
      final k = letters.indexOf(raw);
      if (k >= 0) {
        chosen = k;
        break;
      }
      final num = int.tryParse(raw);
      if (num != null && num >= 1 && num <= 4) {
        chosen = num - 1;
        break;
      }
      print('Please type A, B, C, D, S or Q.');
    }
    answers.add(chosen);
    if (chosen == q.answer) {
      print('Correct. ${q.explanation}\n');
    } else {
      print('The answer is ${letters[q.answer]}. ${q.choices[q.answer]}. ${q.explanation}\n');
    }
  }
  _finish(drill, answers);
}

void _finish(List<DrillQuestion> drill, List<int?> answers) {
  final r = scoreDrill(drill, answers);
  print('\nResults\n${formatResult(r)}');
  if (r.misses.isNotEmpty) {
    print('Review:');
    for (final i in r.misses) {
      final q = drill[i];
      print('  ${i + 1}. ${q.prompt}\n     Correct: ${q.choices[q.answer]}\n     ${q.explanation}');
    }
  }
}
