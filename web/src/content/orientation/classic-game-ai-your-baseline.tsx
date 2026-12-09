// Module 0, topic 2: Classic game AI, your baseline.
// Hand-built lesson: its own markup, styles (./classic-game-ai-your-baseline/lesson.css) and interactive demos.
// Each <Section> title must match a subtopic in data/curriculum.ts, so the "On this page" outline links work.
import './classic-game-ai-your-baseline/lesson.css'
import { Callout, Section, Video } from './classic-game-ai-your-baseline/ui'
import TuneGuard from './classic-game-ai-your-baseline/TuneGuard'
import PathGrid from './classic-game-ai-your-baseline/PathGrid'
import GuardFsm from './classic-game-ai-your-baseline/GuardFsm'
import StateExplosion from './classic-game-ai-your-baseline/StateExplosion'
import SoldierTree from './classic-game-ai-your-baseline/SoldierTree'
import VillagerUtility from './classic-game-ai-your-baseline/VillagerUtility'
import GuardGoap from './classic-game-ai-your-baseline/GuardGoap'
import { ArchTable, PickArch } from './classic-game-ai-your-baseline/ArchCompare'
import Quiz from './classic-game-ai-your-baseline/Quiz'

const toolbox = [
  { icon: '🔁', name: 'State machine', line: '“What mode am I in?”' },
  { icon: '🌳', name: 'Behavior tree', line: '“What’s my priority list?”' },
  { icon: '📊', name: 'Utility AI', line: '“What scores best right now?”' },
  { icon: '🧩', name: 'GOAP', line: '“What steps reach my goal?”' },
]

export default function ClassicGameAi() {
  return (
    <div className="cga">
      <div className="cga-intro">
        <p className="cga-lead">
          Long before machine learning, games were full of guards that hunt you, villagers that live out their day and soldiers that
          flank. All of it runs on a small toolbox of hand-written techniques. Learn the toolbox and you will know exactly
          what a learned model has to beat.
        </p>
        <div className="cga-meta">
          <span>⏱ About 45 minutes</span>
          <span>🧮 No math or code needed</span>
          <span>🕹 9 interactive demos</span>
        </div>
        <div className="cga-toolbox" aria-label="The four techniques in this lesson">
          {toolbox.map((t, i) => (
            <div key={t.name} className="cga-toolbox-card" style={{ animationDelay: `${i * 120}ms` }}>
              <span className="cga-toolbox-icon" aria-hidden>
                {t.icon}
              </span>
              <strong>{t.name}</strong>
              <span className="cga-muted">{t.line}</span>
            </div>
          ))}
        </div>
      </div>

      <Section title="Fun first: what game AI is for" kicker="Part 1 · The job">
        <p>
          In the last lesson, AI meant “sensing, thinking and acting sensibly”. Game AI adds a twist: its real job is not to
          win, it is to make the <strong>game fun</strong>. A guard with perfect aim and instant reflexes is easy to build
          and miserable to play against.
        </p>
        <Callout kind="analogy">
          <p>
            Game AI is like an <strong>actor in a stage fight</strong>. The actor could really punch the hero, but the job is
            to look dangerous, miss convincingly and lose at the right moment. The audience only sees the performance.
          </p>
        </Callout>
        <p>
          Play with the guard below. Find settings that feel <em>fun</em>, then make it unfair, then boring. Finally, tick the
          “bark” box and watch what happens to how smart it seems.
        </p>
        <TuneGuard />
        <Callout kind="key">
          <p>
            Players judge an NPC by what they <strong>see and hear</strong>, not by what happens inside it. Designers call
            this the <em>illusion of intelligence</em>. A cheap trick that shows the NPC’s thinking (a bark, a glance, a
            pause) often beats a clever algorithm nobody notices.
          </p>
        </Callout>
        <Callout kind="npc">
          <p>
            Your research is judged on behavior players can feel: does the NPC react on time, consistently, and in a way that
            makes sense? Any model you add must make the <em>performance</em> better, not just the math.
          </p>
        </Callout>
      </Section>

      <Section title="Seeing and moving: senses and pathfinding" kicker="Part 1 · The job">
        <p>
          Before an NPC can decide anything, it needs two basic skills. It has to <strong>sense</strong> the world (can I see
          the player? did I hear something?) and it has to <strong>move</strong> through it without walking into walls.
          Neither one needs learning.
        </p>
        <ul className="cga-iconlist">
          <li>
            <span>👁</span>
            <div>
              <strong>Vision cone.</strong> The guard sees you only if you are close enough, inside its field of view, and no
              wall blocks the line between you. Three simple checks, run every few frames.
            </div>
          </li>
          <li>
            <span>🗺</span>
            <div>
              <strong>Pathfinding.</strong> The map is split into squares (or a <em>navmesh</em> of floor shapes). A search
              algorithm explores outward from the guard until it reaches you, then traces the route back.
            </div>
          </li>
        </ul>
        <p>
          Draw walls, move yourself into the guard’s cone, click the guard to turn it, then press “Find a path”. Compare the
          two search methods.
        </p>
        <PathGrid />
        <Callout kind="analogy">
          <p>
            <strong>Dijkstra</strong> is like searching for lost keys by checking every room in rings around you.{' '}
            <strong>A*</strong> is the same search with a hunch: “they’re probably near the front door”, so it checks those
            rooms first. That hunch is called a <em>heuristic</em>, and it is why A* is in almost every game.
          </p>
        </Callout>
        <Video
          id="-L-WgKMFuhE"
          title="A* Pathfinding (E01: algorithm explanation)"
          channel="Sebastian Lague"
          why="A clear, visual walk through exactly what A* does on a grid, square by square. The same search you just watched."
        />
        <p>
          Senses and movement are the NPC’s eyes and legs. The rest of this lesson is about the brain: given what it senses,
          what should it do next? There are four classic answers.
        </p>
      </Section>

      <Section title="Finite state machines" kicker="Part 2 · The toolbox">
        <p>
          The oldest and simplest brain. The NPC is always in exactly one <strong>state</strong> (a mode, like Patrol or
          Chase). Each state has its own behavior. <strong>Events</strong> (a noise, seeing you) move it along an arrow to a
          different state. That is the whole idea.
        </p>
        <Callout kind="analogy">
          <p>
            A <strong>traffic light</strong> is a state machine: green, yellow, red. It is always in one of them, and a timer
            moves it to the next. It never invents a fourth color.
          </p>
        </Callout>
        <p>Be the player. Make noises, step into view and hide, and watch the guard move through its states.</p>
        <GuardFsm />
        <Video
          id="JyF0oyarz4U"
          title="The AI of Half-Life: Finite State Machines"
          channel="AI and Games"
          why="How Half-Life’s famous soldiers were built from state machines, and why the technique ruled game AI for years."
        />
        <p>
          State machines are fast, predictable and easy to draw. The trouble starts when the NPC needs to do more. Each new
          state might need an arrow to and from almost every other state. Drag the slider to see what that does.
        </p>
        <StateExplosion />
        <Callout kind="warn">
          <p>
            This is called the <strong>state explosion</strong>. Studios patched it with “hierarchical” state machines
            (states inside states), but by the mid-2000s many moved on to the next tool.
          </p>
        </Callout>
      </Section>

      <Section title="Behavior trees" kicker="Part 2 · The toolbox">
        <p>
          A behavior tree replaces the web of arrows with a <strong>priority list</strong> that branches. Many times per
          second the game “ticks” the tree: it starts at the top and works down, trying the most important behavior first and
          falling back to the next one if that fails.
        </p>
        <p>The tree is built from just four kinds of node:</p>
        <div className="cga-nodekinds">
          <div>
            <b className="cga-bt-key">?</b>
            <strong>Selector</strong>
            <span>“Try these until one works.” Like asking friends for a lift, one by one.</span>
          </div>
          <div>
            <b className="cga-bt-key">→</b>
            <strong>Sequence</strong>
            <span>“Do all of these, in order.” Like a recipe: stop if a step fails.</span>
          </div>
          <div>
            <b className="cga-bt-key">🔍</b>
            <strong>Condition</strong>
            <span>A yes/no question about the world.</span>
          </div>
          <div>
            <b className="cga-bt-key">⚡</b>
            <strong>Action</strong>
            <span>Actually do something.</span>
          </div>
        </div>
        <p>
          Here is the classic example from the video below: a combat soldier, Halo style. Change what is happening on the
          battlefield and watch each tick light up: green for success, red for failure.
        </p>
        <SoldierTree />
        <Callout kind="key">
          <p>
            Order is priority. “Escape a grenade” sits above “Fight the player”, so the soldier can never keep shooting while
            standing on a live grenade, however the rest of the tree is changed. Designers love trees because branches are easy to read, reuse and test.
          </p>
        </Callout>
        <Video
          id="6VBCXvfNlCM"
          title="Behaviour Trees: The Cornerstone of Modern Game AI"
          channel="AI and Games"
          why="Where behavior trees came from (Halo 2), how selectors and sequences work, and why nearly every engine ships with them."
        />
        <Callout kind="npc">
          <p>
            In your Sketch II prototype, the language model sometimes welcomed someone it should have refused. In a behavior
            tree that bug is nearly impossible, because the safety check always runs first. Keep that in mind: rules are bad at nuance, but very good at guarantees.
          </p>
        </Callout>
      </Section>

      <Section title="Utility AI and scoring" kicker="Part 2 · The toolbox">
        <p>
          Trees always try options in the same order. Real people don’t: you eat when you get hungry <em>enough</em>, unless
          something more urgent comes up. <strong>Utility AI</strong> captures that. Every few moments the NPC gives every
          possible action a <strong>score from 0 to 1</strong> and does whichever scores highest.
        </p>
        <Callout kind="analogy">
          <p>
            It is how you pick what to do on a Saturday. Laundry gets more urgent as the pile grows, food as you get hungry,
            the gym as the week goes by. You don’t follow a fixed list; you do whatever feels most pressing right now.
          </p>
        </Callout>
        <p>
          Each score comes from a <strong>response curve</strong>: a shape that turns a number (hunger, boredom, time)
          into how much the NPC cares. The example is a villager in the style of The Sims, the most famous utility-AI game. Move the sliders, click a bar to see its curve, then press “Play a whole day”.
        </p>
        <VillagerUtility />
        <Video
          id="d63hbJYYqM8"
          title="Utility AI with examples"
          channel="This Is Vini"
          why="Scores, response curves and picking the best action, explained with simple NPC examples like the ones above."
        />
        <Callout kind="warn">
          <p>
            Utility AI behaves more naturally, but every curve is hand-tuned, and two options with nearly equal scores can make
            the NPC <strong>flip-flop</strong> between them. Designers add tricks like “stick with your choice for a few
            seconds” to stop the jitter.
          </p>
        </Callout>
        <Callout kind="npc" title="Your module project">
          <p>
            At the end of this module you will build a utility-AI NPC of your own, just like this villager. It becomes your{' '}
            <strong>baseline</strong>: the hand-built bar every learned model in the course must beat.
          </p>
        </Callout>
      </Section>

      <Section title="Goal-oriented action planning (GOAP)" kicker="Part 2 · The toolbox">
        <p>
          The last tool turns things around. Instead of telling the NPC <em>what to do</em>, the designer gives it a{' '}
          <strong>goal</strong> and a box of small <strong>actions</strong>. Each action says what it needs first (its{' '}
          <em>preconditions</em>), what it changes (its <em>effects</em>) and how costly it is. A planner searches for the
          cheapest chain of actions that reaches the goal.
        </p>
        <Callout kind="analogy">
          <p>
            It is a satnav for actions. You say where you want to end up; it works out the turns. Close a road (take away the
            key) and it finds another route by itself.
          </p>
        </Callout>
        <GuardGoap />
        <p>
          Notice that the planner uses the same cheapest-first search as A* pathfinding. GOAP is pathfinding through{' '}
          <em>situations</em> instead of squares.
        </p>
        <Video
          id="PaOLBOuyswI"
          title="Building the AI of F.E.A.R. with Goal Oriented Action Planning"
          channel="AI and Games"
          why="The game that made GOAP famous: soldiers that seemed to flank and improvise, built from a few dozen small actions and a planner."
        />
      </Section>

      <Section title="Choosing an architecture, and where each one breaks" kicker="Part 3 · Your baseline">
        <p>
          No tool wins everywhere. Each one trades control for flexibility. Real games mix them: a state machine for the
          big modes, a behavior tree inside each mode, a utility score to pick targets.
        </p>
        <ArchTable />
        <div className="cga-spectrum" aria-label="From designer control to emergent behavior">
          <span>🎬 Designer in control</span>
          <div className="cga-spectrum-bar">
            <i style={{ left: '6%' }}>🔁</i>
            <i style={{ left: '30%' }}>🌳</i>
            <i style={{ left: '58%' }}>📊</i>
            <i style={{ left: '78%' }}>🧩</i>
            <i style={{ left: '95%' }} className="is-ml">
              🤖
            </i>
          </div>
          <span>🌱 Emergent, surprising</span>
        </div>
        <p className="cga-muted cga-center">Learned models (🤖) sit at the far right: the most adaptable, and the hardest to control.</p>
        <PickArch />
        <Video
          id="ValJk15l_y8"
          title="How does videogame AI make its decisions? (FSM, Behaviour Trees, BDI, GOAP)"
          channel="Bitwise"
          why="A side-by-side tour of the same techniques you just met, a good recap before the quiz."
        />
        <Callout kind="key" title="What every classic technique shares">
          <p>
            Every rule, arrow, curve and action was <strong>written by a person</strong>. That makes classic AI fast,
            predictable and testable, which is why it ships in nearly every game. It also means the NPC can only handle what
            someone thought of. That gap is where learned models come in, and it is the subject of the next topic.
          </p>
        </Callout>
      </Section>

      <Section title="Check yourself" kicker="Wrap-up">
        <div className="cga-takeaways">
          <p className="cga-takeaways-title">Key takeaways</p>
          <ul>
            <li>
              Game AI exists to make the game <strong>fun and believable</strong>, not to win. Players judge what they see.
            </li>
            <li>
              NPCs sense with simple checks (a <strong>vision cone</strong>) and move with <strong>A*</strong> pathfinding.
            </li>
            <li>
              <strong>State machines</strong>: one mode at a time, events move along arrows. Simple, but they explode.
            </li>
            <li>
              <strong>Behavior trees</strong>: a ticking priority list built from selectors, sequences, conditions and
              actions.
            </li>
            <li>
              <strong>Utility AI</strong>: score every option with response curves and do the best one.
            </li>
            <li>
              <strong>GOAP</strong>: give a goal and small actions; a planner finds the cheapest chain.
            </li>
            <li>
              All of them are hand-written. A well-tuned utility-AI NPC is the <strong>baseline</strong> your models must beat.
            </li>
          </ul>
        </div>
        <p>Seven questions. Answer them all, then mark the lesson complete below.</p>
        <Quiz />
      </Section>
    </div>
  )
}
