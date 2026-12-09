// Module 0, topic 3: Where learned models fit.
// Hand-built lesson: its own markup, styles (./where-learned-models-fit/lesson.css) and interactive demos.
// Each <Section> title must match a subtopic in data/curriculum.ts, so the "On this page" outline links work.
import './where-learned-models-fit/lesson.css'
import { Callout, Quiz, Section, Video } from './where-learned-models-fit/ui'
import JobExplode from './where-learned-models-fit/JobExplode'
import JobMatcher, { SketchStacks } from './where-learned-models-fit/JobMatcher'
import HybridPipeline from './where-learned-models-fit/HybridPipeline'
import ConfidenceGate from './where-learned-models-fit/ConfidenceGate'
import SafetyNets from './where-learned-models-fit/SafetyNets'
import ModelOrRules from './where-learned-models-fit/ModelOrRules'
import { questions } from './where-learned-models-fit/questions'

export default function WhereLearnedModelsFit() {
  return (
    <div className="wlf">
      <div className="wlf-intro">
        <p className="wlf-lead">
          You now have two toolboxes: hand-written game AI that is fast and dependable, and learned models that cope with
          the unexpected. The real skill is not picking one. It is knowing which <em>part</em> of an NPC each one should run.
        </p>
        <div className="wlf-meta">
          <span>⏱ About 35 minutes</span>
          <span>🧮 No math or code needed</span>
          <span>🕹 6 interactive demos</span>
        </div>
        <div className="wlf-hero" aria-hidden>
          <div className="wlf-hero-side">
            <span>📜</span>
            <strong>Rules</strong>
            <em>predictable · cheap · testable</em>
          </div>
          <div className="wlf-hero-mid">
            <span className="wlf-hero-npc">💂</span>
            <span className="wlf-hero-plus">best of both</span>
          </div>
          <div className="wlf-hero-side">
            <span>🤖</span>
            <strong>Models</strong>
            <em>flexible · adaptive · surprising</em>
          </div>
        </div>
      </div>

      <Section title="An NPC is a bundle of jobs" kicker="Part 1 · Taking an NPC apart">
        <p>
          Take a guard at a city gate, the kind every open-world RPG has. From the outside it is one character. On the
          inside it does several quite different jobs, one after another, every time a traveller speaks. Press the button to see them.
        </p>
        <JobExplode />
        <Callout kind="analogy">
          <p>
            A restaurant is not one “cook”. There is a host who greets you, a waiter who remembers your usual, a chef who
            decides and a dishwasher who never improvises. You would hire different people, with different skills, for
            each. An NPC is the same: each job can get its own tool.
          </p>
        </Callout>
        <Callout kind="key">
          <p>
            “Should my NPC use AI?” is the wrong question. Ask it <strong>job by job</strong>: which of these jobs would
            get better with a learned model, and which are already solved?
          </p>
        </Callout>
      </Section>

      <Section title="Matching each job to a kind of model" kicker="Part 1 · Taking an NPC apart">
        <p>
          Different jobs call for different kinds of model. You will build every one of these later in the course; for
          now, just learn to tell them apart. Hire one for each job below.
        </p>
        <JobMatcher />
        <p>
          Your own prototypes already work this way. Each one is a stack of jobs, some learned and some hand-written:
        </p>
        <SketchStacks />
        <Video
          id="JeYP9eyIl4E"
          title="How Forza’s Drivatar Actually Works"
          channel="AI and Games"
          why="A shipped example of exactly this idea: a model learned from players handles one job (driving style) inside an otherwise scripted racing game."
        />
        <Video
          id="dm_yY-hddvE"
          title="How Machine Learning is Transforming the Video Games Industry"
          channel="AI and Games"
          why="A tour of where studios really use machine learning today, and which jobs they still leave to classic AI."
        />
      </Section>

      <Section title="Hybrid designs: models inside a scripted loop" kicker="Part 2 · Putting them together">
        <p>
          The tempting design is to hand everything to one big model: “here is what the traveller said, decide what to do
          and say it”. The safer design keeps the game’s scripted loop in charge and calls small models for the jobs
          they are good at. Try both with each traveller’s line.
        </p>
        <HybridPipeline />
        <Callout kind="analogy">
          <p>
            A hybrid NPC is like a <strong>pilot with an autopilot</strong>. The autopilot handles the smooth, fiddly
            parts. The pilot sets the rules it cannot break and takes over when something looks wrong. Nobody lets the
            autopilot decide where the plane goes.
          </p>
        </Callout>
        <Callout kind="npc">
          <p>
            Look at the fourth traveller. With the model in charge, the guard waves a wanted criminal through with a smile:
            the same kind of failure your Sketch II prototype showed. In the hybrid, memory and a hard rule catch it before the language model writes a
            single word.
          </p>
        </Callout>
        <Video
          id="F_Tpfn1LxEA"
          title="Bringing AI NPCs to Life On-Device With NVIDIA ACE Small Language Models in Dead Meat"
          channel="NVIDIA Game Developer (GDC 2025)"
          why="A real game running a small language model on the player’s own GPU for an interrogation scene: on-device dialogue, wrapped in game logic."
        />
      </Section>

      <Section title="Rules as a safety fallback" kicker="Part 2 · Putting them together">
        <p>
          Every learned model is wrong sometimes. The question is not <em>if</em> it fails, but what the player sees when
          it does. The answer is a <strong>fallback</strong>: a simple rule that takes over whenever the model can’t be
          trusted.
        </p>
        <p>
          Most classifiers report how sure they are. A common first net is a <strong>confidence threshold</strong>: below
          it, ignore the model and use the rule.
        </p>
        <ConfidenceGate />
        <p>
          Confidence is only one net. A robust NPC stacks several, each catching a different kind of failure.
        </p>
        <SafetyNets />
        <Callout kind="analogy">
          <p>
            A trapeze artist can try ambitious tricks <em>because</em> there is a net. The net doesn’t make the act
            boring; it makes it possible. Fallback rules let you ship a model that is right only most of the time.
          </p>
        </Callout>
        <Callout kind="npc" title="Your research question Q5">
          <p>
            “When should the game fall back to a script?” is one of your thesis questions. You just met its main levers:
            time limits, confidence thresholds and allowed-action checks. Later modules give you the tools to measure
            where each threshold should sit.
          </p>
        </Callout>
      </Section>

      <Section title="When not to use a model" kicker="Part 3 · Judgment">
        <p>
          A model costs memory, time, testing effort and a little predictability. Sometimes that price buys nothing. Use
          this checklist on any job, or pick an example to see how it scores.
        </p>
        <ModelOrRules />
        <ul className="wlf-iconlist">
          <li>
            <span>✅</span>
            <div>
              <strong>Good fits:</strong> understanding free text or voice, varied dialogue and barks, recognizing player
              style, physical reactions, fuzzy memory.
            </div>
          </li>
          <li>
            <span>🚫</span>
            <div>
              <strong>Poor fits:</strong> pathfinding, doors and switches, prices and rewards, anything a quest depends
              on, anything that must happen exactly the same way every time.
            </div>
          </li>
        </ul>
        <Video
          id="qCkqpRnk1oU"
          title="Why is It Difficult to Make Good AI for Games?"
          channel="AI and Games"
          why="Why game AI is judged on fun, control and reliability, and why that makes designers cautious about handing jobs to learned models."
        />
      </Section>

      <Section title="Check yourself" kicker="Wrap-up">
        <div className="wlf-takeaways">
          <p className="wlf-takeaways-title">Key takeaways</p>
          <ul>
            <li>
              An NPC is a <strong>bundle of jobs</strong>: perceive, remember, decide, move and speak. Decide job by job.
            </li>
            <li>
              Match the job to the model: <strong>classifiers</strong> label, <strong>language models</strong> write,{' '}
              <strong>memory</strong> recalls, <strong>RL policies</strong> control bodies, and solved jobs stay as{' '}
              <strong>rules</strong>.
            </li>
            <li>
              <strong>Hybrid</strong> designs keep the scripted loop in charge; models only suggest.
            </li>
            <li>
              <strong>Fallback rules</strong> catch late, unsure or illegal answers before the player sees them.
            </li>
            <li>Don’t use a model where a rule already works, where one mistake breaks the game, or where nobody wants variety.</li>
          </ul>
        </div>
        <p>Six questions. Answer them all, then mark the lesson complete below.</p>
        <Quiz questions={questions} perfect="Perfect. You know where models belong." />
      </Section>
    </div>
  )
}
