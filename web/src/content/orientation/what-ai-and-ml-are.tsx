// Module 0, topic 1: What AI and ML are.
// Hand-built lesson: its own markup, styles (./what-ai-and-ml-are/lesson.css) and interactive demos.
// Each <Section> title must match a subtopic in data/curriculum.ts, so the "On this page" outline links work.
import type { ReactNode } from 'react'
import { slugify } from '../../lib/course'
import './what-ai-and-ml-are/lesson.css'
import SenseThinkAct from './what-ai-and-ml-are/SenseThinkAct'
import IsItAI from './what-ai-and-ml-are/IsItAI'
import AiCircles from './what-ai-and-ml-are/AiCircles'
import Timeline from './what-ai-and-ml-are/Timeline'
import RulesVsLearning from './what-ai-and-ml-are/RulesVsLearning'
import SpamRules from './what-ai-and-ml-are/SpamRules'
import Glossary from './what-ai-and-ml-are/Glossary'
import KnobFitter from './what-ai-and-ml-are/KnobFitter'
import ModelScale from './what-ai-and-ml-are/ModelScale'
import ThrowLoop from './what-ai-and-ml-are/ThrowLoop'
import TrainVsInfer from './what-ai-and-ml-are/TrainVsInfer'
import Families from './what-ai-and-ml-are/Families'
import FamilyMap from './what-ai-and-ml-are/FamilyMap'
import FamilyQuiz from './what-ai-and-ml-are/FamilyQuiz'
import MythCards from './what-ai-and-ml-are/MythCards'
import Quiz from './what-ai-and-ml-are/Quiz'
import Video from './what-ai-and-ml-are/Video'

function Section({ title, kicker, children }: { title: string; kicker: string; children: ReactNode }) {
  return (
    <section id={slugify(title)} className="lesson-section wai-section">
      <p className="wai-kicker">{kicker}</p>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Callout({ kind, title, children }: { kind: 'analogy' | 'npc' | 'key'; title?: string; children: ReactNode }) {
  const label = { analogy: 'Everyday analogy', npc: 'In your game', key: 'Key idea' }[kind]
  const icon = { analogy: '💡', npc: '🎮', key: '🔑' }[kind]
  return (
    <aside className={`wai-callout wai-callout-${kind}`}>
      <span className="wai-callout-icon" aria-hidden>
        {icon}
      </span>
      <div>
        <p className="wai-callout-label">{title ?? label}</p>
        {children}
      </div>
    </aside>
  )
}

export default function WhatAiAndMlAre() {
  return (
    <div className="wai">
      <div className="wai-intro">
        <p className="wai-lead">
          “AI” is on every product box, and “machine learning” sounds like something only mathematicians do. Both
          ideas are simpler than they sound. By the end of this lesson you will be able to explain them to a friend,
          and you will have trained three tiny models with your own hands.
        </p>
        <div className="wai-meta">
          <span>⏱ About 40 minutes</span>
          <span>🧮 No math or code needed</span>
          <span>🕹 9 interactive demos</span>
        </div>
        <div className="wai-cast">
          <p className="wai-cast-title">Two classic examples will follow us through the lesson</p>
          <div className="wai-cast-row">
            <div className="wai-cast-card">
              <span className="wai-cast-face" aria-hidden>
                💂
              </span>
              <div>
                <strong>The guard</strong>
                <p>Patrols a castle in a stealth game. Has to notice you, decide what you are up to, and react.</p>
              </div>
            </div>
            <div className="wai-cast-card">
              <span className="wai-cast-face" aria-hidden>
                🏠
              </span>
              <div>
                <strong>The house-price predictor</strong>
                <p>The “hello world” of machine learning: guess what a house will sell for from its size, learned from past sales.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Section title="What counts as intelligence" kicker="Part 1 · The big picture">
        <p>
          <strong>Artificial intelligence (AI)</strong> is the effort to make computers do things that would need
          intelligence if a person did them: recognizing a face, choosing a chess move, understanding a sentence,
          deciding whether that noise in the corridor was an intruder.
        </p>
        <p>
          Underneath all of these is the same simple cycle. Something intelligent <em>senses</em> the world,{' '}
          <em>thinks</em> about what it sensed, and <em>acts</em>. Then the world changes and the cycle starts again,
          many times a second for a game character. Pick an example and watch the loop run.
        </p>
        <SenseThinkAct />
        <Callout kind="key">
          <p>
            AI is a <strong>goal</strong> (smart behavior), not one specific technique. Anything that senses, decides
            and acts in a way that looks sensible can be called AI, no matter how it works inside.
          </p>
        </Callout>
        <p>
          That definition is wide, so people argue about the edges. Try it yourself: for each gadget below, decide
          whether you would call it AI. The reveal tells you <em>how</em> each one gets its smarts, which will matter
          in the next section.
        </p>
        <IsItAI />
        <Video
          id="a0_lo_GDcFw"
          title="What Is Artificial Intelligence? Crash Course AI #1"
          channel="CrashCourse"
          why="A friendly overview of what AI is, what it can and can’t do today, and how narrow most AI really is. A good companion to this section."
        />
      </Section>

      <Section title="AI, ML and deep learning: circles inside circles" kicker="Part 1 · The big picture">
        <p>
          You will hear “AI”, “machine learning”, “deep learning” and “generative AI” used as if they meant the same
          thing. They don’t. Each one is a smaller circle inside the one before it.
        </p>
        <Callout kind="analogy">
          <p>
            Think of <strong>vehicles → cars → electric cars → self-driving electric cars</strong>. Every electric car
            is a car, and every car is a vehicle, but a bicycle is a vehicle that is not a car. In the same way, every
            ML system is AI, but plenty of AI (like the stealth-game guards) involves no learning at all.
          </p>
        </Callout>
        <AiCircles />
        <p>
          These ideas are older than most people think. The field got its name in 1956, and game AI has been a
          testing ground the whole way. Scroll the timeline to see how we got from hand-written rules to models that
          learn.
        </p>
        <Timeline />
      </Section>

      <Section title="Writing rules vs. learning from examples" kicker="Part 2 · The core idea">
        <p>
          Here is the single most important idea in this lesson. In <strong>normal programming</strong>, a person
          writes the rules, and the computer applies them to data to get answers. In{' '}
          <strong>machine learning</strong>, we flip it around: we give the computer data <em>and</em> the answers,
          and it works out the rules by itself.
        </p>
        <RulesVsLearning />
        <Callout kind="analogy">
          <p>
            How did you learn what a dog is? Nobody gave you a rulebook (“four legs, fur, tail, barks…”). A cat has
            four legs, fur and a tail too. Instead, people pointed at dogs and said “dog” until your brain worked out
            the pattern on its own. That is learning from examples, and it is exactly what ML does.
          </p>
        </Callout>
        <p>
          So why not just write rules? Because for messy, real-world problems, rules break. Try it. Below are ten
          emails. Turn rules on and off to build your own spam filter, and see how close you can get to a perfect
          score.
        </p>
        <SpamRules />
        <Video
          id="R9OHn5ZF4Uo"
          title="How Machines Learn"
          channel="CGP Grey"
          why="Why nobody writes the rules for modern bots, and how they are grown from examples and tests instead. The same flip from rules to learning you just tried."
        />
        <Callout kind="npc">
          <p>
            Game AI hits the same wall. A guard written with if-then rules works well until players do something the
            designer never imagined, like stacking crates to climb a wall. Every new situation needs a new rule, and
            the rules start to clash. Learned models are one way to handle situations nobody wrote a rule for. That
            is the starting point of this whole course.
          </p>
        </Callout>
        <p>
          Learning is not always better, though. Hand-written rules are predictable, easy to test and cost almost
          nothing to run. That is why most games still use them, and why later in the course we will mix the two.
        </p>
      </Section>

      <Section title="Models, parameters and training in plain words" kicker="Part 2 · The core idea">
        <p>
          ML comes with its own vocabulary. The words sound technical, but each one names a simple idea. Click a
          card to flip it and see the word used in the house-price example.
        </p>
        <Glossary />
        <p>
          The best way to understand these words is to <em>be</em> the learning algorithm. An estate agent wants a rule
          for pricing houses by their size. The model is a straight line with two knobs (two{' '}
          <strong>parameters</strong>): how much the price goes up per square metre, and a base price. Turn the knobs until the line passes close
          to the real prices. The red lines show how far off each guess is.
        </p>
        <KnobFitter />
        <Video
          id="wvWpdrfoEv0"
          title="How AI, Like ChatGPT, *Really* Learns"
          channel="CGP Grey"
          why="A short follow-up to the video above. Learning as a machine nudging dials to reduce its mistakes: exactly the knob-turning you just did by hand."
        />
        <Callout kind="key">
          <p>
            <strong>Training</strong> is just the computer turning the knobs for you, a little at a time, always in
            the direction that makes the error smaller. A model is a formula with knobs; learning is finding good knob
            settings from examples.
          </p>
        </Callout>
        <p>
          Our house-price model has two knobs. The models you will build later have thousands, millions or billions. The
          idea is exactly the same; there are just more knobs to turn.
        </p>
        <ModelScale />
      </Section>

      <Section title="The learning loop: guess, check, adjust" kicker="Part 2 · The core idea">
        <p>
          How does the computer know which way to turn the knobs? It repeats one simple loop:
        </p>
        <ol className="wai-steps">
          <li>
            <strong>Guess.</strong> Make a prediction with the current knob settings.
          </li>
          <li>
            <strong>Check.</strong> Compare it with the right answer. How far off was it, and in which direction?
          </li>
          <li>
            <strong>Adjust.</strong> Nudge the knobs a little to shrink that error. Then go back to step 1.
          </li>
        </ol>
        <Callout kind="analogy">
          <p>
            It is how you learn to throw a ball into a bin. Throw, see that you fell short, throw a bit harder. See
            that you overshot, ease off. Nobody tells you the perfect force; you find it from your misses.
          </p>
        </Callout>
        <p>
          Below, the thrower has one knob: <strong>throw strength</strong>. Press “Throw” and watch each step of the
          loop. Then play with the <strong>learning rate</strong>: how big a correction the thrower makes after each
          miss.
        </p>
        <ThrowLoop />
        <p>
          You have just met the most important setting in all of machine learning. With a learning rate that is too
          small, learning crawls. Too big, and every correction overshoots, so the model swings back and forth or
          flies off completely. Every model in this course, up to the language models, is trained with this same
          guess, check, adjust loop. In Module 2 you will see it called <em>gradient descent</em>.
        </p>
      </Section>

      <Section title="Training vs. using a model" kicker="Part 2 · The core idea">
        <p>
          A model lives two separate lives. First it is <strong>trained</strong>: slow, expensive, done once (or now
          and then). Then it is <strong>used</strong> to make predictions, which ML people call{' '}
          <strong>inference</strong>: fast, cheap, done over and over again with the knobs frozen.
        </p>
        <Callout kind="analogy">
          <p>
            Training is a student studying for weeks before an exam. Inference is the student answering questions in
            the exam hall: quick, and no new studying happens there. In a game, training happens on the developer’s
            computer before the game ships. Inference happens on the player’s computer, every time the NPC has to
            decide something.
          </p>
        </Callout>
        <TrainVsInfer />
        <Callout kind="npc">
          <p>
            This split is the heart of your research. “On-device” means inference runs on the player’s own hardware,
            next to the game, with no server. It has to be fast enough to fit inside a frame and reliable enough that
            the guard never waves an intruder through as a friend.
          </p>
        </Callout>
      </Section>

      <Section title="The main families of machine learning" kicker="Part 3 · The landscape">
        <p>
          Machine learning methods are grouped by <strong>what kind of feedback</strong> the model learns from. There
          are three big families. Each one is like a different way of teaching a person.
        </p>
        <Families />
        <div className="wai-video-row">
          <Video
            id="4qVRBYAdLAo"
            title="Supervised Learning: Crash Course AI #2"
            channel="CrashCourse"
            why="Learning from labeled examples, step by step, with a simple model you can follow along."
          />
          <Video
            id="nIgIv4IfJ6s"
            title="Reinforcement Learning: Crash Course AI #9"
            channel="CrashCourse"
            why="Trial, error and rewards, like the dog in the grid, plus exploring vs. exploiting."
          />
        </div>
        <p>
          There is a second, separate question: <strong>what kind of model</strong> does the learning? It could be a
          small classical model like a decision tree, a neural network, or a language model (which is a very large
          neural network trained on text). Any family can be paired with any kind of model. The map below places
          some real examples, including your own prototypes.
        </p>
        <FamilyMap />
        <p>Quick check: which family fits each problem?</p>
        <FamilyQuiz />
      </Section>

      <Section title="Myths and limits" kicker="Part 3 · The landscape">
        <p>
          Now that you know what ML really is, a few popular ideas fall apart. Flip each card to see the myth meet
          the facts.
        </p>
        <MythCards />
        <Callout kind="npc">
          <p>
            Your own prototypes showed the most important limit for games: small models are already fast enough, but
            their behavior is not yet reliable. A model that is right 95% of the time still gets it wrong once every
            twenty decisions, and players notice. Much of this course is about closing that gap.
          </p>
        </Callout>
      </Section>

      <Section title="Check yourself" kicker="Wrap-up">
        <div className="wai-takeaways">
          <p className="wai-takeaways-title">Key takeaways</p>
          <ul>
            <li>
              <strong>AI</strong> is any technique for smart behavior: sense, think, act. It doesn’t have to learn.
            </li>
            <li>
              <strong>ML</strong> is AI that learns its rules from examples instead of having them written by hand.
            </li>
            <li>
              <strong>Deep learning</strong> is ML with many-layered neural networks; language models are a kind of
              deep learning.
            </li>
            <li>
              A <strong>model</strong> is a formula with knobs (<strong>parameters</strong>). <strong>Training</strong>{' '}
              turns the knobs to shrink the error, using a guess, check, adjust loop.
            </li>
            <li>
              The <strong>learning rate</strong> controls how big each adjustment is: too small is slow, too big
              overshoots.
            </li>
            <li>
              <strong>Training</strong> happens once on a big computer; <strong>inference</strong> happens every time
              the model is used, for an NPC on the player’s device.
            </li>
            <li>
              Three families: <strong>supervised</strong> (examples with answers), <strong>unsupervised</strong> (no
              answers, find structure), <strong>reinforcement</strong> (trial, error and rewards).
            </li>
          </ul>
        </div>
        <p>Seven questions. Answer them all, then mark the lesson complete below.</p>
        <Quiz />
      </Section>
    </div>
  )
}
