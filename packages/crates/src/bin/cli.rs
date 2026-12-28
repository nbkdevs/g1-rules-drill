use g1_rules_drill::{build_drill, find_topic, format_result, questions, score, topics, DrillOptions};
use std::io::{self, BufRead, IsTerminal, Write};

const HELP: &str = "g1-rules-drill: Ontario G1 rules of the road drills from the terminal

Usage:
  g1-rules-drill                      interactive mixed drill (10 questions)
  g1-rules-drill --topic parking      drill one topic (name, or a unique part of it)
  g1-rules-drill --count 5            number of questions
  g1-rules-drill --seed 42            reproducible drill
  g1-rules-drill --print              print the drill with answers and explanations
  g1-rules-drill --topics             list topics and question counts
  g1-rules-drill --help

Answers: A-D (or 1-4), S to skip, Q to finish and score.
Study aid only. Not affiliated with the MTO, DriveTest or ServiceOntario.";

fn main() {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let mut opts = DrillOptions::default();
    let (mut print, mut list) = (false, false);
    let mut i = 0;
    while i < args.len() {
        match args[i].as_str() {
            "--topic" | "-t" => {
                i += 1;
                opts.topic = args.get(i).cloned();
            }
            "--count" | "-n" => {
                i += 1;
                opts.count = args.get(i).and_then(|v| v.parse().ok());
            }
            "--seed" => {
                i += 1;
                opts.seed = args.get(i).and_then(|v| v.parse().ok());
            }
            "--print" => print = true,
            "--topics" | "--list" => list = true,
            "--help" | "-h" => {
                println!("{HELP}");
                return;
            }
            other => {
                eprintln!("Unknown option: {other}");
                std::process::exit(2);
            }
        }
        i += 1;
    }
    if list {
        for (t, n) in topics() {
            println!("{t}: {n}");
        }
        println!("Total: {} rules questions", questions().len());
        return;
    }
    if let Some(t) = &opts.topic {
        if find_topic(t).is_none() {
            eprintln!("Unknown or ambiguous topic: {t}. Use --topics to list them.");
            std::process::exit(2);
        }
    }
    let drill = build_drill(&opts);
    let letters = ['A', 'B', 'C', 'D'];
    if print || !io::stdin().is_terminal() {
        for (n, q) in drill.iter().enumerate() {
            println!("{}. [{}] {}", n + 1, q.topic, q.prompt);
            for (k, c) in q.choices.iter().enumerate() {
                println!("   {}. {}", letters[k], c);
            }
            if print {
                println!("   Answer: {}. {}\n   Why: {}", letters[q.answer], q.choices[q.answer], q.explanation);
            }
            println!();
        }
        if !print {
            println!("Run in a terminal to take the drill interactively, or use --print.");
        }
        return;
    }
    println!("G1 rules drill: {} questions. Type A-D, S to skip, Q to finish.\n", drill.len());
    let stdin = io::stdin();
    let mut lines = stdin.lock().lines();
    let mut answers: Vec<Option<usize>> = Vec::new();
    for (n, q) in drill.iter().enumerate() {
        println!("Question {} of {}  [{}]", n + 1, drill.len(), q.topic);
        println!("{}", q.prompt);
        for (k, c) in q.choices.iter().enumerate() {
            println!("  {}. {}", letters[k], c);
        }
        let mut chosen = None;
        loop {
            print!("Your answer: ");
            io::stdout().flush().ok();
            let Some(Ok(line)) = lines.next() else {
                answers.resize(drill.len(), None);
                finish(&drill, &answers);
                return;
            };
            let raw = line.trim().to_uppercase();
            if raw == "Q" {
                answers.resize(drill.len(), None);
                finish(&drill, &answers);
                return;
            }
            if raw == "S" || raw.is_empty() {
                break;
            }
            if let Some(k) = letters.iter().position(|l| l.to_string() == raw) {
                chosen = Some(k);
                break;
            }
            if let Ok(k) = raw.parse::<usize>() {
                if (1..=4).contains(&k) {
                    chosen = Some(k - 1);
                    break;
                }
            }
            println!("Please type A, B, C, D, S or Q.");
        }
        answers.push(chosen);
        if chosen == Some(q.answer) {
            println!("Correct. {}\n", q.explanation);
        } else {
            println!("The answer is {}. {}. {}\n", letters[q.answer], q.choices[q.answer], q.explanation);
        }
    }
    finish(&drill, &answers);
}

fn finish(drill: &[g1_rules_drill::DrillQuestion], answers: &[Option<usize>]) {
    let r = score(drill, answers);
    println!("\nResults\n{}", format_result(&r));
    if !r.misses.is_empty() {
        println!("Review:");
        for &i in &r.misses {
            let q = &drill[i];
            println!("  {}. {}\n     Correct: {}\n     {}", i + 1, q.prompt, q.choices[q.answer], q.explanation);
        }
    }
}
