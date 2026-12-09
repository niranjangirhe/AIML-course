export const questions = [
  {
    q: 'At 60 frames per second, how long does each frame get?',
    options: ['About 6 ms', 'About 16.7 ms', 'About 60 ms'],
    answer: 1,
    why: '1000 ms ÷ 60 frames ≈ 16.7 ms, shared by drawing, physics, audio and all the AI.',
  },
  {
    q: 'A model takes 40 ms. Why not just run it in one frame?',
    options: ['It would be less accurate', 'That frame would take 50+ ms and the whole game would hitch', 'Models can’t run inside games'],
    answer: 1,
    why: 'Going over budget delays the whole frame, so players feel a stutter even if the NPC is offscreen.',
  },
  {
    q: 'Which trick keeps every frame smooth AND gets the answer back fastest?',
    options: ['Running it all in one frame', 'Slicing it into 5 ms pieces', 'Running it on a background thread'],
    answer: 2,
    why: 'Another CPU core does the work in parallel, so the game keeps drawing and the answer arrives a few frames later.',
  },
  {
    q: 'A 0.6-billion-knob model stored in 16-bit needs roughly…',
    options: ['120 MB', '1.2 GB plus a little working memory', '12 GB'],
    answer: 1,
    why: '0.6 billion × 2 bytes ≈ 1.2 GB. In 4-bit it shrinks to about a quarter of that.',
  },
  {
    q: 'You have 60 NPCs and the AI is too slow. Which change does NOT help?',
    options: ['Batch several NPCs into one model call', 'Only use the model for NPCs near the player', 'Raise the temperature'],
    answer: 2,
    why: 'Temperature changes randomness, not speed. Batching and level of detail both cut the work.',
  },
  {
    q: 'Why do flaky tests matter for an NPC model?',
    options: ['They make the game look worse', 'When results change between runs you can’t tell a real bug from bad luck', 'They use more memory'],
    answer: 1,
    why: 'Fixing the seed or using temperature 0 makes failures repeatable, so you can find and fix them.',
  },
  {
    q: 'When does a learned guard “beat the baseline”?',
    options: ['When it adapts better, even if it sometimes stutters', 'When it passes every constraint and adapts better than the rule-based guard', 'When it uses the biggest model that fits'],
    answer: 1,
    why: 'Latency, smoothness, memory and consistency are pass/fail. Adaptability is only worth something once they all pass.',
  },
]
