// Module 0, topic 4: The constraints.
// Hand-built lesson: its own markup, styles (./the-constraints/lesson.css) and interactive demos.
// Each <Section> title must match a subtopic in data/curriculum.ts, so the "On this page" outline links work.
import './the-constraints/lesson.css'
import { Callout, Quiz, Section, Video } from './the-constraints/ui'
import FrameBudget from './the-constraints/FrameBudget'
import AcrossFrames from './the-constraints/AcrossFrames'
import MemoryFit from './the-constraints/MemoryFit'
import ManyNpcs from './the-constraints/ManyNpcs'
import { Replays, TestSuite } from './the-constraints/Determinism'
import Scorecard from './the-constraints/Scorecard'
import { questions } from './the-constraints/questions'

const limits = [
  { icon: '⏱', name: 'Time', line: 'a few milliseconds per frame' },
  { icon: '💾', name: 'Memory', line: 'whatever the game leaves free' },
  { icon: '👥', name: 'Scale', line: 'many NPCs, not one' },
  { icon: '🔁', name: 'Repeatability', line: 'same input, same behavior' },
]

export default function TheConstraints() {
  return (
    <div className="cst">
      <div className="cst-intro">
        <p className="cst-lead">
          A model that works on its own is not yet a model that works in a game. Inside a game it has to share the
          computer with graphics, physics and sound, answer in time, fit in memory, and behave the same way twice. These
          limits decide which models your NPCs can use at all.
        </p>
        <div className="cst-meta">
          <span>⏱ About 35 minutes</span>
          <span>🧮 A little arithmetic, no code</span>
          <span>🕹 7 interactive demos</span>
        </div>
        <div className="cst-limits" aria-label="The four constraints">
          {limits.map((l, i) => (
            <div key={l.name} className="cst-limit" style={{ animationDelay: `${i * 120}ms` }}>
              <span>{l.icon}</span>
              <strong>{l.name}</strong>
              <em>{l.line}</em>
            </div>
          ))}
        </div>
      </div>

      <Section title="Frame budgets and latency" kicker="Part 1 · Time">
        <p>
          A game is a flip-book. Many times per second it works out what changed and draws a new picture, called a{' '}
          <strong>frame</strong>. At 60 frames per second, everything for one frame has to finish in{' '}
          <strong>16.7 milliseconds</strong>. That slice of time is the <strong>frame budget</strong>, and the NPC’s
          model gets only a small piece of it.
        </p>
        <Callout kind="analogy">
          <p>
            Think of a pit stop crew with 16 seconds per car. Tyres, fuel and wings each get a few seconds. If the fuel
            person takes 30 seconds, it doesn’t matter how good the fuel was: the whole stop was late.
          </p>
        </Callout>
        <FrameBudget />
        <p>
          Two different times matter here, and it is easy to mix them up:
        </p>
        <ul className="cst-iconlist">
          <li>
            <span>🎞</span>
            <div>
              <strong>Frame time:</strong> how long each frame takes. Too long and the whole game stutters.
            </div>
          </li>
          <li>
            <span>⚡</span>
            <div>
              <strong>Latency:</strong> how long from an event (a vase smashes in the next room) to the NPC’s reaction. Your thesis
              targets <em>under 200 ms</em>.
            </div>
          </li>
        </ul>
        <Video
          id="nbHCU--VvpQ"
          title="Does Higher FPS = More Stutter? Framerate vs. Frame Pacing"
          channel="optimum"
          why="Why one slow frame feels worse than a lower but steady frame rate. Exactly what happens when a model spikes a frame."
        />
      </Section>

      <Section title="Thinking across frames" kicker="Part 1 · Time">
        <p>
          Here is the good news: an NPC doesn’t have to decide inside one frame. People take about a quarter of a second
          to react, so a decision that arrives a few frames later still feels natural. The trick is to spread the work
          so no single frame gets too heavy.
        </p>
        <AcrossFrames />
        <Callout kind="key">
          <p>
            Latency and frame time are separate budgets. A background thread keeps frames smooth while the model takes
            several frames to answer. As long as the answer arrives within about 200 ms, the player sees a quick,
            natural reaction.
          </p>
        </Callout>
        <Callout kind="npc" title="Your research question Q1">
          <p>
            “Which decisions can run locally?” is partly a timing question. A classifier that answers in 5 ms can run
            every frame. A language model that needs 150 ms has to run in the background, with a rule covering the gap.
          </p>
        </Callout>
      </Section>

      <Section title="Memory and VRAM" kicker="Part 2 · Space">
        <p>
          A model is a big list of numbers: its knobs (parameters). Every knob has to sit in memory while the model runs.
          On a graphics card that memory is called <strong>VRAM</strong>, and the game’s textures and meshes have
          already claimed most of it.
        </p>
        <p className="cst-formula">
          memory ≈ <b>number of knobs</b> × <b>bytes per knob</b> (+ a bit of working space)
        </p>
        <p>
          The second number is the lever. Storing each knob with less precision, called <strong>quantization</strong>,
          shrinks a model a lot for a small loss in quality. Try different devices, models and precisions.
        </p>
        <MemoryFit />
        <Callout kind="analogy">
          <p>
            Quantization is like rounding prices to the nearest coin. “12.3456 gold” becomes “12 gold”. You lose a
            little detail, but the shop’s price list fits on one page instead of four.
          </p>
        </Callout>
        <Video
          id="K75j8MkwgJ0"
          title="Optimize Your AI - Quantization Explained"
          channel="Matt Williams"
          why="What 8-bit and 4-bit versions of a model really are, and how much memory and quality they trade. Plain language, no math."
        />
      </Section>

      <Section title="Many NPCs at once" kicker="Part 2 · Space">
        <p>
          Your prototypes each had one smart NPC. A real game has a market full of them. If each one needs its own model
          call every frame, the cost grows with the crowd. Three classic tricks keep it in check.
        </p>
        <ManyNpcs />
        <ul className="cst-iconlist">
          <li>
            <span>📦</span>
            <div>
              <strong>Batching:</strong> one model call answers for many NPCs at once, much cheaper than one call each.
            </div>
          </li>
          <li>
            <span>🔭</span>
            <div>
              <strong>Level of detail:</strong> games already draw faraway objects with less detail. Do the same for
              brains: distant NPCs run simple rules.
            </div>
          </li>
          <li>
            <span>⏳</span>
            <div>
              <strong>Think less often:</strong> a shopper doesn’t need a new plan 60 times a second. Every few frames is
              plenty.
            </div>
          </li>
        </ul>
      </Section>

      <Section title="Determinism and testing" kicker="Part 3 · Trust">
        <p>
          Rule-based NPCs are <strong>deterministic</strong>: the same situation always produces the same behavior. That
          makes them easy to test. Language models usually pick each word with a little randomness, controlled by a
          setting called <strong>temperature</strong>. That gives variety, and also surprises.
        </p>
        <Replays />
        <Callout kind="analogy">
          <p>
            Temperature is like how adventurous a cook is feeling. At zero, they make the house recipe every time. Turn
            it up and you get creative dishes, plus the occasional disaster.
          </p>
        </Callout>
        <p>
          Randomness matters most when you test. A test that passes on one run and fails on the next is called{' '}
          <strong>flaky</strong>, and a suite full of flaky tests tells you nothing. Run the suite twice, with and
          without a fixed seed.
        </p>
        <TestSuite />
        <Video
          id="MkaazQttbpc"
          title="The Secret Controls for your LLM: Temperature, Top-K, Top-P, etc"
          channel="Gary Explains"
          why="What temperature and the other sampling settings actually do when a language model picks its next word."
        />
        <Callout kind="npc">
          <p>
            Your thesis measures <em>behavioral consistency</em>. That is only measurable if you can replay the same
            scenario and get comparable results, so every experiment in this course fixes its seeds.
          </p>
        </Callout>
      </Section>

      <Section title="The scorecard every model must pass" kicker="Part 3 · Trust">
        <p>
          Put it all together and you get the scorecard used for the rest of the course. A learned NPC must pass every
          hard constraint, and only then do we ask whether it adapts better than the rule-based baseline from{' '}
          <em>Classic game AI</em>.
        </p>
        <Scorecard />
        <Callout kind="key">
          <p>
            This is your thesis in one table: <strong>response latency</strong>, <strong>behavioral consistency</strong>{' '}
            and <strong>adaptability</strong>, on the player’s own device. Every later module adds a tool that moves
            one of these rows.
          </p>
        </Callout>
      </Section>

      <Section title="Check yourself" kicker="Wrap-up">
        <div className="cst-takeaways">
          <p className="cst-takeaways-title">Key takeaways</p>
          <ul>
            <li>
              At 60 fps each frame gets <strong>16.7 ms</strong> for everything. The NPC model gets a small slice.
            </li>
            <li>
              <strong>Frame time</strong> and <strong>latency</strong> are different. Background threads and time-slicing
              keep frames smooth while the answer arrives within ~200 ms.
            </li>
            <li>
              Memory ≈ knobs × bytes per knob. <strong>Quantization</strong> (8-bit, 4-bit) shrinks models to fit next to
              the game.
            </li>
            <li>
              Crowds need <strong>batching</strong>, <strong>level of detail</strong> and <strong>thinking less often</strong>.
            </li>
            <li>
              <strong>Temperature</strong> adds variety and randomness; fixed seeds make behavior and tests repeatable.
            </li>
            <li>A model beats the baseline only if it passes every constraint and adapts better.</li>
          </ul>
        </div>
        <p>Seven questions. Answer them all, then mark the lesson complete below.</p>
        <Quiz questions={questions} perfect="Perfect. You have finished the orientation module." />
      </Section>
    </div>
  )
}
