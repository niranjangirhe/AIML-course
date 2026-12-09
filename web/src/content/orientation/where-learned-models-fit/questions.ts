export const questions = [
  {
    q: 'Why split an NPC into jobs (perceive, remember, decide, move, speak)?',
    options: ['So each job can use the tool that suits it best', 'Because models can only do one thing at a time', 'To make the NPC slower'],
    answer: 0,
    why: 'Some jobs love models (messy text, dialogue), others are solved by rules (paths, guarantees).',
  },
  {
    q: 'Which job is the best fit for a small language model?',
    options: ['Finding a route to the barracks', 'Writing the guard’s reply in its own voice', 'Arresting a known wanted criminal'],
    answer: 1,
    why: 'Generating fresh sentences is exactly what language models do.',
  },
  {
    q: 'In a hybrid design, who has the final say on what the guard actually does?',
    options: ['The language model', 'The scripted loop (rules)', 'The player'],
    answer: 1,
    why: 'Models suggest labels, memories and words. The script decides which actions are allowed.',
  },
  {
    q: 'Raising the confidence threshold for trusting the classifier…',
    options: ['Removes every mistake', 'Means fewer mistakes, but the model decides less often', 'Makes the model smarter'],
    answer: 1,
    why: 'It’s a dial between clever-but-risky and safe-but-scripted. Some confident mistakes still slip through.',
  },
  {
    q: 'A model’s answer arrives after the frame’s time budget. What should happen?',
    options: ['Freeze the game until it arrives', 'Fall back to a rule for now', 'Crash'],
    answer: 1,
    why: 'A time limit is a safety net: late answers are replaced by a scripted response.',
  },
  {
    q: 'Which job should almost certainly stay as rules?',
    options: ['Understanding free-form typed requests', 'Quest reward amounts', 'Varied bark lines'],
    answer: 1,
    why: 'Already solved, critical to the game economy, and nobody wants variety in it.',
  },
]
