import 'package:g1_rules_drill/g1_rules_drill.dart';
import 'package:test/test.dart';

void main() {
  test('bank has 60 valid questions in 11 topics', () {
    expect(questions.length, 60);
    expect(topics().length, 11);
    expect(topics().values.reduce((a, b) => a + b), 60);
    for (final q in questions) {
      expect(q.choices.length, 4);
      expect(q.choices.toSet().length, 4);
      expect(q.answer, inInclusiveRange(0, 3));
      expect(q.explanation.length, greaterThan(20));
    }
  });

  test('topic lookup', () {
    expect(findTopic('parking'), 'Parking');
    expect(findTopic('right'), 'Right of way');
    expect(findTopic('zzz'), isNull);
  });

  test('topic drill uses only that topic and keeps the answer text', () {
    final d = buildDrill(topic: 'Parking', seed: 3);
    expect(d.length, 6);
    for (final q in d) {
      expect(q.topic, 'Parking');
      final orig = questions.firstWhere((o) => o.id == q.id);
      expect(q.choices[q.answer], orig.correctChoice);
    }
  });

  test('mixed drill defaults to 10 and seed is reproducible', () {
    final a = buildDrill(seed: 9);
    final b = buildDrill(seed: 9);
    expect(a.length, 10);
    expect(a.map((q) => q.id).toList(), b.map((q) => q.id).toList());
    expect(a.map((q) => q.id).toSet().length, 10);
  });

  test('unknown topic throws', () {
    expect(() => buildDrill(topic: 'nope'), throwsArgumentError);
  });

  test('scoring against the 80% mark', () {
    final d = buildDrill(count: 10, seed: 1);
    final all = [for (final q in d) q.answer];
    expect(scoreDrill(d, all).passed, isTrue);
    final eight = <int?>[...all];
    eight[0] = (d[0].answer + 1) % 4;
    eight[1] = null;
    var r = scoreDrill(d, eight);
    expect(r.correct, 8);
    expect(r.passed, isTrue);
    expect(r.needed, 8);
    eight[2] = null;
    r = scoreDrill(d, eight);
    expect(r.passed, isFalse);
    expect(r.misses.length, 3);
  });

  test('mastery', () {
    expect(mastery('Parking', {'r39': true, 'r40': true, 'r41': true}), 50.0);
  });
}
