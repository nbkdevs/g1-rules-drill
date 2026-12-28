//! Ontario G1 rules of the road drill.
//!
//! An original bank of 60 rules questions across 11 topics (licensing and G1 rules,
//! right of way, school buses and streetcars, intersections and lights, speed and
//! following, parking, sharing the road, night and weather, demerit points, seatbelts
//! and freeways). Build topic drills, shuffle choices, score answers against the 80%
//! mark and track mastery per topic.
//!
//! Study aid only. Not affiliated with the MTO, DriveTest or ServiceOntario.
//!
//! ```
//! use g1_rules_drill::{build_drill, score, DrillOptions};
//! let drill = build_drill(&DrillOptions { topic: Some("Parking".into()), count: Some(5), seed: Some(42) });
//! assert_eq!(drill.len(), 5);
//! let answers: Vec<Option<usize>> = drill.iter().map(|q| Some(q.answer)).collect();
//! assert!(score(&drill, &answers).passed);
//! ```

mod bank;

/// One multiple-choice question.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Question {
    pub id: &'static str,
    pub topic: &'static str,
    pub prompt: &'static str,
    pub choices: [&'static str; 4],
    pub answer: usize,
    pub explanation: &'static str,
}

/// A question prepared for a drill, with its choices shuffled.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct DrillQuestion {
    pub id: &'static str,
    pub topic: &'static str,
    pub prompt: &'static str,
    pub choices: Vec<&'static str>,
    pub answer: usize,
    pub explanation: &'static str,
}

/// Options for [`build_drill`].
#[derive(Debug, Clone, Default)]
pub struct DrillOptions {
    /// Topic name (case-insensitive; a unique prefix or substring also matches). `None` = mixed.
    pub topic: Option<String>,
    /// Number of questions. Defaults to the whole topic, or 10 for a mixed drill.
    pub count: Option<usize>,
    /// Seed for a reproducible drill.
    pub seed: Option<u64>,
}

/// Score for one topic.
#[derive(Debug, Clone, PartialEq)]
pub struct TopicScore {
    pub topic: &'static str,
    pub correct: usize,
    pub total: usize,
}

/// Result of scoring a drill.
#[derive(Debug, Clone, PartialEq)]
pub struct DrillResult {
    pub correct: usize,
    pub total: usize,
    pub percent: f64,
    /// Questions needed to reach 80%.
    pub needed: usize,
    pub passed: bool,
    pub topics: Vec<TopicScore>,
    /// Indexes of missed or skipped questions.
    pub misses: Vec<usize>,
}

/// Pass mark used for drills (80%).
pub const PASS_MARK: f64 = 0.8;

/// The full rules bank.
pub fn questions() -> &'static [Question] {
    bank::QUESTIONS
}

/// Topic names in bank order, with question counts.
pub fn topics() -> Vec<(&'static str, usize)> {
    let mut out: Vec<(&'static str, usize)> = Vec::new();
    for q in bank::QUESTIONS {
        match out.iter_mut().find(|(t, _)| *t == q.topic) {
            Some((_, n)) => *n += 1,
            None => out.push((q.topic, 1)),
        }
    }
    out
}

/// Resolve a topic name: exact match first, then a unique case-insensitive substring.
pub fn find_topic(name: &str) -> Option<&'static str> {
    let n = name.trim().to_lowercase();
    let all = topics();
    if let Some((t, _)) = all.iter().find(|(t, _)| t.to_lowercase() == n) {
        return Some(t);
    }
    let hits: Vec<&'static str> = all.iter().filter(|(t, _)| t.to_lowercase().contains(&n)).map(|(t, _)| *t).collect();
    if hits.len() == 1 { Some(hits[0]) } else { None }
}

/// Small deterministic PRNG (SplitMix64).
#[derive(Debug, Clone)]
pub struct Rng(u64);

impl Rng {
    pub fn new(seed: u64) -> Self {
        Rng(seed.wrapping_add(0x9E37_79B9_7F4A_7C15))
    }
    pub fn next_u64(&mut self) -> u64 {
        self.0 = self.0.wrapping_add(0x9E37_79B9_7F4A_7C15);
        let mut z = self.0;
        z = (z ^ (z >> 30)).wrapping_mul(0xBF58_476D_1CE4_E5B9);
        z = (z ^ (z >> 27)).wrapping_mul(0x94D0_49BB_1331_11EB);
        z ^ (z >> 31)
    }
    fn below(&mut self, n: usize) -> usize {
        (self.next_u64() % n as u64) as usize
    }
    /// Fisher-Yates shuffle.
    pub fn shuffle<T>(&mut self, v: &mut [T]) {
        for i in (1..v.len()).rev() {
            let j = self.below(i + 1);
            v.swap(i, j);
        }
    }
}

fn seed_now() -> u64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_nanos() as u64)
        .unwrap_or(1)
}

/// Build a drill. Unknown topics give an empty drill (see [`find_topic`]).
pub fn build_drill(opts: &DrillOptions) -> Vec<DrillQuestion> {
    let mut rng = Rng::new(opts.seed.unwrap_or_else(seed_now));
    let mut pool: Vec<&Question> = match &opts.topic {
        Some(t) => match find_topic(t) {
            Some(topic) => bank::QUESTIONS.iter().filter(|q| q.topic == topic).collect(),
            None => return Vec::new(),
        },
        None => bank::QUESTIONS.iter().collect(),
    };
    rng.shuffle(&mut pool);
    let default = if opts.topic.is_some() { pool.len() } else { 10 };
    let count = opts.count.unwrap_or(default).min(pool.len());
    pool.into_iter()
        .take(count)
        .map(|q| {
            let mut order = [0usize, 1, 2, 3];
            rng.shuffle(&mut order);
            DrillQuestion {
                id: q.id,
                topic: q.topic,
                prompt: q.prompt,
                choices: order.iter().map(|&i| q.choices[i]).collect(),
                answer: order.iter().position(|&i| i == q.answer).unwrap(),
                explanation: q.explanation,
            }
        })
        .collect()
}

/// Score answers (chosen index per question, `None` = skipped) against the 80% mark.
pub fn score(drill: &[DrillQuestion], answers: &[Option<usize>]) -> DrillResult {
    let mut correct = 0;
    let mut misses = Vec::new();
    let mut topics: Vec<TopicScore> = Vec::new();
    for (i, q) in drill.iter().enumerate() {
        let ok = answers.get(i).copied().flatten() == Some(q.answer);
        let t = match topics.iter_mut().find(|t| t.topic == q.topic) {
            Some(t) => t,
            None => {
                topics.push(TopicScore { topic: q.topic, correct: 0, total: 0 });
                topics.last_mut().unwrap()
            }
        };
        t.total += 1;
        if ok {
            correct += 1;
            t.correct += 1;
        } else {
            misses.push(i);
        }
    }
    let total = drill.len();
    let needed = (total as f64 * PASS_MARK - 1e-9).ceil() as usize;
    let percent = if total == 0 { 0.0 } else { (correct as f64 / total as f64 * 1000.0).round() / 10.0 };
    DrillResult { correct, total, percent, needed, passed: total > 0 && correct >= needed, topics, misses }
}

/// Mastery for a topic: share of the topic's questions whose latest attempt was correct.
/// `latest` maps question id to whether the most recent attempt was right.
pub fn mastery(topic: &str, latest: &dyn Fn(&str) -> Option<bool>) -> f64 {
    let Some(t) = find_topic(topic) else { return 0.0 };
    let qs: Vec<&Question> = bank::QUESTIONS.iter().filter(|q| q.topic == t).collect();
    if qs.is_empty() {
        return 0.0;
    }
    let right = qs.iter().filter(|q| latest(q.id) == Some(true)).count();
    (right as f64 / qs.len() as f64 * 1000.0).round() / 10.0
}

/// Plain-text report of a drill result.
pub fn format_result(r: &DrillResult) -> String {
    let mut s = format!(
        "Score: {} / {} ({}%)  {}\n",
        r.correct,
        r.total,
        r.percent,
        if r.passed { "at or above 80%".to_string() } else { format!("below 80%: {} needed", r.needed) }
    );
    if r.topics.len() > 1 {
        s.push_str("By topic:\n");
        for t in &r.topics {
            s.push_str(&format!("  - {}: {} / {}\n", t.topic, t.correct, t.total));
        }
    }
    s
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn bank_has_60_valid_questions() {
        assert_eq!(questions().len(), 60);
        for q in questions() {
            assert!(q.answer < 4);
            let mut c = q.choices.to_vec();
            c.sort();
            c.dedup();
            assert_eq!(c.len(), 4, "duplicate choice in {}", q.id);
            assert!(q.explanation.len() > 20);
        }
        assert_eq!(topics().len(), 11);
        assert_eq!(topics().iter().map(|t| t.1).sum::<usize>(), 60);
    }

    #[test]
    fn topic_lookup() {
        assert_eq!(find_topic("parking"), Some("Parking"));
        assert_eq!(find_topic("right"), Some("Right of way"));
        assert_eq!(find_topic("school"), Some("School buses and streetcars"));
        assert_eq!(find_topic("zzz"), None);
    }

    #[test]
    fn topic_drill_uses_only_that_topic_and_keeps_answer_text() {
        let d = build_drill(&DrillOptions { topic: Some("Parking".into()), count: None, seed: Some(3) });
        assert_eq!(d.len(), 6);
        for q in &d {
            assert_eq!(q.topic, "Parking");
            let orig = questions().iter().find(|o| o.id == q.id).unwrap();
            assert_eq!(q.choices[q.answer], orig.choices[orig.answer]);
        }
    }

    #[test]
    fn mixed_default_is_10_and_seed_is_reproducible() {
        let a = build_drill(&DrillOptions { seed: Some(9), ..Default::default() });
        let b = build_drill(&DrillOptions { seed: Some(9), ..Default::default() });
        assert_eq!(a.len(), 10);
        assert_eq!(a, b);
        let mut ids: Vec<_> = a.iter().map(|q| q.id).collect();
        ids.sort();
        ids.dedup();
        assert_eq!(ids.len(), 10);
    }

    #[test]
    fn scoring_against_80_percent() {
        let d = build_drill(&DrillOptions { count: Some(10), seed: Some(1), ..Default::default() });
        let all: Vec<Option<usize>> = d.iter().map(|q| Some(q.answer)).collect();
        let r = score(&d, &all);
        assert_eq!(r.correct, 10);
        assert!(r.passed);
        let mut eight = all.clone();
        eight[0] = Some((d[0].answer + 1) % 4);
        eight[1] = None;
        let r = score(&d, &eight);
        assert_eq!(r.correct, 8);
        assert!(r.passed);
        assert_eq!(r.needed, 8);
        eight[2] = None;
        let r = score(&d, &eight);
        assert!(!r.passed);
        assert_eq!(r.misses.len(), 3);
    }

    #[test]
    fn mastery_counts_latest_correct() {
        let m = mastery("Parking", &|id| if id == "r39" || id == "r40" || id == "r41" { Some(true) } else { None });
        assert_eq!(m, 50.0);
    }

    #[test]
    fn unknown_topic_gives_empty_drill() {
        assert!(build_drill(&DrillOptions { topic: Some("nope".into()), ..Default::default() }).is_empty());
    }
}
