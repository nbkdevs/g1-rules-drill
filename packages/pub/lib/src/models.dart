/// One multiple-choice question from the rules bank.
class Question {
  final String id;
  final String topic;
  final String prompt;
  final List<String> choices;
  final int answer;
  final String explanation;

  const Question({
    required this.id,
    required this.topic,
    required this.prompt,
    required this.choices,
    required this.answer,
    required this.explanation,
  });

  /// Text of the correct choice.
  String get correctChoice => choices[answer];

  Map<String, Object?> toJson() => {
        'id': id,
        'topic': topic,
        'prompt': prompt,
        'choices': choices,
        'answer': answer,
        'explanation': explanation,
      };
}

/// A question prepared for a drill, with its choices shuffled.
class DrillQuestion {
  final String id;
  final String topic;
  final String prompt;
  final List<String> choices;
  final int answer;
  final String explanation;

  const DrillQuestion({
    required this.id,
    required this.topic,
    required this.prompt,
    required this.choices,
    required this.answer,
    required this.explanation,
  });

  Map<String, Object?> toJson() => {
        'id': id,
        'topic': topic,
        'prompt': prompt,
        'choices': choices,
        'answer': answer,
        'explanation': explanation,
      };
}

/// Score for one topic inside a drill.
class TopicScore {
  final String topic;
  int correct = 0;
  int total = 0;
  TopicScore(this.topic);

  Map<String, Object?> toJson() => {'topic': topic, 'correct': correct, 'total': total};
}

/// Result of scoring a drill.
class DrillResult {
  final int correct;
  final int total;
  final double percent;

  /// Questions needed to reach 80%.
  final int needed;
  final bool passed;
  final List<TopicScore> topics;

  /// Indexes of missed or skipped questions.
  final List<int> misses;

  const DrillResult({
    required this.correct,
    required this.total,
    required this.percent,
    required this.needed,
    required this.passed,
    required this.topics,
    required this.misses,
  });

  Map<String, Object?> toJson() => {
        'correct': correct,
        'total': total,
        'percent': percent,
        'needed': needed,
        'passed': passed,
        'topics': topics.map((t) => t.toJson()).toList(),
        'misses': misses,
      };
}
