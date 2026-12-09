// The course roadmap. Every lesson page will hang off these ids later.
// Built backwards from the thesis direction on girhe.com/research and girhe.com/portfolio.

export type Level = 'Beginner' | 'Intermediate' | 'Advanced'

export type Topic = {
  title: string
  subtopics: string[]
}

export type Module = {
  id: string
  number: number
  title: string
  level: Level
  summary: string
  /** How this module feeds the end goal: on-device models driving dynamic NPCs. */
  npcAngle: string
  /** Research questions (Q1–Q6) this module prepares you for. */
  rqs: string[]
  /** Your existing prototypes this module connects to. */
  sketches: string[]
  topics: Topic[]
  /** The hands-on build that closes the module. */
  project: string
}

export type Part = {
  id: string
  title: string
  tagline: string
  modules: Module[]
}

export type ResearchQuestion = {
  id: string
  question: string
}

export const course = {
  title: 'On-Device AI for Dynamic NPCs',
  subtitle:
    'A hands-on course that starts from zero and builds, step by step, to the research in your thesis proposal: compact models on the player’s own device that make NPCs remember, decide, react and speak.',
  thesis:
    'How can compact models running on the player’s own device make NPC behavior dynamic, from adaptive decisions to physics-driven responses, while maintaining real-time performance and behavioral consistency?',
  gap: 'Your prototypes showed that compact models are already fast enough. What they lacked was reliable behavior: the shopkeeper NPC welcomed someone it should have refused, and the ragdoll ignored the weight of what hit it. This course is built to close that gap.',
  metrics: [
    { name: 'Response latency', detail: 'Event to action, inside a budget such as 200 ms.' },
    { name: 'Behavioral consistency', detail: 'Decisions follow memory and event details.' },
    { name: 'Adaptability', detail: 'Behavior changes sensibly across repeated play.' },
  ],
}

export const researchQuestions: ResearchQuestion[] = [
  { id: 'Q1', question: 'Which decisions can run locally?' },
  { id: 'Q2', question: 'How should an NPC use its memory?' },
  { id: 'Q3', question: 'When should the world adapt?' },
  { id: 'Q4', question: 'How does adaptation feel to the player?' },
  { id: 'Q5', question: 'When should the game fall back to a script?' },
  { id: 'Q6', question: 'Can specialised decision models support real-time gameplay?' },
]

export const sketchNames: Record<string, string> = {
  'Sketch I': 'Physics-driven reactions',
  'Sketch II': 'Shopkeeper with memory',
  'Sketch III': 'Adaptive bosses',
  'Sketch IV': 'Evolving enemy populations',
  'Sketch V': 'Traffic that remembers',
}

export const parts: Part[] = [
  {
    id: 'start',
    title: 'Starting from zero',
    tagline: 'No prior AI or ML assumed. The tools, the math and the core idea of learning from data.',
    modules: [
      {
        id: 'orientation',
        number: 0,
        title: 'Orientation: the NPC problem',
        level: 'Beginner',
        summary:
          'What AI and ML actually are, how game AI works today, and the map from this course to your research questions.',
        npcAngle:
          'Sets the target. Every later module is judged by whether it helps an NPC act better within a real-time budget.',
        rqs: ['Q1', 'Q5'],
        sketches: ['Sketch II'],
        topics: [
          {
            title: 'What AI and ML are',
            subtopics: [
              'What counts as intelligence',
              'AI, ML and deep learning: circles inside circles',
              'Writing rules vs. learning from examples',
              'Models, parameters and training in plain words',
              'The learning loop: guess, check, adjust',
              'Training vs. using a model',
              'The main families of machine learning',
              'Myths and limits',
              'Check yourself',
            ],
          },
          {
            title: 'Classic game AI, your baseline',
            subtopics: [
              'Fun first: what game AI is for',
              'Seeing and moving: senses and pathfinding',
              'Finite state machines',
              'Behavior trees',
              'Utility AI and scoring',
              'Goal-oriented action planning (GOAP)',
              'Choosing an architecture, and where each one breaks',
              'Check yourself',
            ],
          },
          {
            title: 'Where learned models fit',
            subtopics: [
              'An NPC is a bundle of jobs',
              'Matching each job to a kind of model',
              'Hybrid designs: models inside a scripted loop',
              'Rules as a safety fallback',
              'When not to use a model',
              'Check yourself',
            ],
          },
          {
            title: 'The constraints',
            subtopics: [
              'Frame budgets and latency',
              'Thinking across frames',
              'Memory and VRAM',
              'Many NPCs at once',
              'Determinism and testing',
              'The scorecard every model must pass',
              'Check yourself',
            ],
          },
        ],
        project: 'Build a rule-based guard NPC with a behavior tree and utility scoring. It becomes the baseline every model must beat.',
      },
      {
        id: 'python',
        number: 1,
        title: 'Python and the data toolkit',
        level: 'Beginner',
        summary: 'The working tools of ML: Python, notebooks, arrays, tables and plots.',
        npcAngle:
          'Every experiment in your thesis is a script that logs game data, trains a model and plots the result.',
        rqs: [],
        sketches: [],
        topics: [
          {
            title: 'Python for ML',
            subtopics: [
              'Python refresher for a JS/TS developer',
              'Virtual environments and packages',
              'Jupyter notebooks',
              'Where Python fits: training vs. real-time inference',
            ],
          },
          {
            title: 'NumPy',
            subtopics: ['Arrays and shapes', 'Vectorized math instead of loops', 'Broadcasting', 'Random numbers and seeds'],
          },
          {
            title: 'Data handling',
            subtopics: ['pandas DataFrames', 'Loading CSV and JSON game logs', 'Cleaning, grouping and joining'],
          },
          {
            title: 'Plotting',
            subtopics: ['Line, bar and scatter plots with matplotlib', 'Histograms and distributions', 'Plotting results honestly'],
          },
        ],
        project: 'Simulate 1,000 guard patrols, log every sighting to a table and chart which states the guard spends its time in.',
      },
      {
        id: 'math',
        number: 2,
        title: 'Math foundations, from the ground up',
        level: 'Beginner',
        summary: 'The math behind every model, taught visually and in code rather than by proof.',
        npcAngle:
          'Vectors describe game state, gradients train behavior, and probabilities describe how sure an NPC is.',
        rqs: ['Q5'],
        sketches: [],
        topics: [
          {
            title: 'Functions and graphs',
            subtopics: ['Functions as input to output', 'Linear, exponential and log functions', 'Sigmoid and softmax'],
          },
          {
            title: 'Linear algebra',
            subtopics: [
              'Vectors and what they represent',
              'Dot products and similarity',
              'Matrices and matrix multiplication',
              'Shapes: the most common bug in ML code',
            ],
          },
          {
            title: 'Calculus',
            subtopics: [
              'Slope and the derivative',
              'Partial derivatives and gradients',
              'The chain rule',
              'Optimization as walking downhill',
            ],
          },
          {
            title: 'Probability',
            subtopics: [
              'Events, probability and distributions',
              'Conditional probability and Bayes’ rule',
              'Expectation and variance',
              'Sampling',
            ],
          },
          {
            title: 'Statistics and information',
            subtopics: [
              'Mean, median and percentiles',
              'Maximum likelihood',
              'Entropy and cross-entropy',
              'KL divergence',
            ],
          },
        ],
        project: 'Implement gradient descent in NumPy and fit a curve, plotting every step.',
      },
      {
        id: 'ml-fundamentals',
        number: 3,
        title: 'How machines learn: the classic ML toolkit',
        level: 'Beginner',
        summary:
          'The core loop of learning from data, and the standard models every ML course teaches: regression, classification and unsupervised learning, built from scratch and then with scikit-learn.',
        npcAngle:
          'Every NPC model, from a decision tree to a language model, is trained and judged with this loop. These simple models are also your first baselines.',
        rqs: ['Q1', 'Q6'],
        sketches: ['Sketch II', 'Sketch III'],
        topics: [
          {
            title: 'Framing problems',
            subtopics: [
              'Supervised, unsupervised, semi-supervised and reinforcement learning',
              'Regression vs. classification vs. clustering',
              'Features and labels from game state',
              'Parametric vs. non-parametric models',
            ],
          },
          {
            title: 'Data preparation and features',
            subtopics: [
              'Feature engineering',
              'Scaling: standardization and normalization',
              'Encoding categories: one-hot and ordinal',
              'Missing values and outliers',
              'Data leakage',
            ],
          },
          {
            title: 'How training works',
            subtopics: [
              'Loss functions: MSE, MAE, log loss, hinge',
              'Gradient descent: batch, stochastic, mini-batch',
              'Learning rate and convergence',
              'Closed-form solutions (normal equation) vs. iterative training',
            ],
          },
          {
            title: 'Regression models',
            subtopics: [
              'Simple and multiple linear regression',
              'Polynomial regression',
              'Ridge (L2), Lasso (L1) and Elastic Net',
              'Support vector regression',
              'k-NN regression',
              'Reading coefficients and residuals',
            ],
          },
          {
            title: 'Classification models',
            subtopics: [
              'Logistic regression, binary and multiclass (softmax)',
              'The perceptron',
              'k-nearest neighbors and distance metrics',
              'Naive Bayes: Gaussian, multinomial, Bernoulli',
              'Linear and quadratic discriminant analysis (LDA, QDA)',
              'Support vector machines, margins and the kernel trick',
              'One-vs-rest and one-vs-one for many classes',
            ],
          },
          {
            title: 'Unsupervised learning',
            subtopics: [
              'k-means clustering and choosing k',
              'Hierarchical clustering',
              'DBSCAN',
              'Gaussian mixture models and EM',
              'PCA for dimensionality reduction',
              't-SNE and UMAP for visualization',
              'Anomaly detection basics',
            ],
          },
          {
            title: 'Generalization',
            subtopics: [
              'Train, validation and test splits',
              'Overfitting and underfitting',
              'The bias–variance trade-off',
              'Regularization',
              'Learning curves',
              'Cross-validation: k-fold and stratified',
              'Hyperparameter tuning: grid and random search',
            ],
          },
          {
            title: 'Evaluation',
            subtopics: [
              'Regression: MSE, RMSE, MAE, R²',
              'Classification: accuracy, precision, recall, F1',
              'Confusion matrices',
              'ROC and precision–recall curves, AUC',
              'Class imbalance and resampling',
              'Baselines: always compare with something simple',
            ],
          },
          {
            title: 'Working with scikit-learn',
            subtopics: ['The fit / predict pattern', 'Pipelines and preprocessing', 'Saving and loading models'],
          },
        ],
        project:
          'Build linear and logistic regression from scratch in NumPy, then compare logistic regression, k-NN, naive Bayes and an SVM in scikit-learn on predicting whether a player will quit the game (churn), the classic game-analytics task. Cluster boss-fight logs into play styles with k-means.',
      },
      {
        id: 'decision-models',
        number: 4,
        title: 'Classical decision models: trees and ensembles',
        level: 'Beginner',
        summary: 'Decision trees and their ensembles: the strongest classic models on tabular game data.',
        npcAngle:
          'A decision tree runs in microseconds and reads like a behavior tree. It is the cheapest learned decision-maker.',
        rqs: ['Q1', 'Q6'],
        sketches: ['Sketch I', 'Sketch II'],
        topics: [
          {
            title: 'Decision trees',
            subtopics: ['Splitting by Gini and entropy', 'Regression trees', 'Depth and pruning', 'Reading a tree as rules'],
          },
          {
            title: 'Ensembles',
            subtopics: [
              'Bagging and random forests',
              'Boosting: AdaBoost',
              'Gradient boosting: XGBoost, LightGBM, CatBoost',
              'Trading size for accuracy',
            ],
          },
          {
            title: 'Explaining decisions',
            subtopics: ['Feature importance', 'SHAP values', 'Why designers want explainable NPCs'],
          },
          {
            title: 'Trees in a game',
            subtopics: ['Exporting a tree as plain code', 'Model size and speed', 'Combining a tree with hand-written rules'],
          },
        ],
        project:
          'Label ragdoll events with the reaction that worked best, then train a tree that uses weight, impact point and time left.',
      },
    ],
  },
  {
    id: 'neural-networks',
    title: 'Neural networks',
    tagline: 'From one neuron to models with memory and attention.',
    modules: [
      {
        id: 'nn-basics',
        number: 5,
        title: 'Neural networks from scratch',
        level: 'Intermediate',
        summary: 'How networks compute, and how backpropagation trains them.',
        npcAngle: 'The building block of every learned policy, memory and language model that follows.',
        rqs: [],
        sketches: [],
        topics: [
          {
            title: 'Building blocks',
            subtopics: ['The neuron', 'Multilayer perceptrons', 'Activation functions'],
          },
          {
            title: 'Backpropagation',
            subtopics: ['Computation graphs', 'Backprop by hand', 'Automatic differentiation'],
          },
          {
            title: 'Making training work',
            subtopics: ['Weight initialization', 'Optimizers: SGD, momentum, Adam', 'Normalization', 'Dropout'],
          },
        ],
        project: 'Write a tiny autograd engine and train a small network with it.',
      },
      {
        id: 'pytorch',
        number: 6,
        title: 'Training in practice with PyTorch',
        level: 'Intermediate',
        summary: 'The everyday craft of building, training and debugging models.',
        npcAngle: 'The workflow you will use for every NPC model you train.',
        rqs: [],
        sketches: [],
        topics: [
          {
            title: 'PyTorch essentials',
            subtopics: ['Tensors and devices (CPU, CUDA, Apple MPS)', 'Modules and parameters', 'Datasets and data loaders'],
          },
          {
            title: 'The training loop',
            subtopics: ['Forward, loss, backward, step', 'Checkpoints', 'Learning rate schedules'],
          },
          {
            title: 'Debugging',
            subtopics: ['Overfit one batch first', 'Reading loss curves', 'Exploding and vanishing gradients'],
          },
          {
            title: 'Experiments',
            subtopics: ['Hyperparameter search', 'Tracking runs', 'Seeds and reproducibility'],
          },
        ],
        project: 'Train a small network to imitate the rule-based guard, then measure where it disagrees with the rules.',
      },
      {
        id: 'sequence-models',
        number: 7,
        title: 'Sequence models: RNNs, LSTMs and GRUs',
        level: 'Intermediate',
        summary: 'Models that carry a memory forward through time.',
        npcAngle:
          'A recurrent hidden state is a fixed-size, very cheap memory of everything an NPC has seen.',
        rqs: ['Q2'],
        sketches: ['Sketch II', 'Sketch V'],
        topics: [
          {
            title: 'Recurrent networks',
            subtopics: ['The recurrent cell', 'Unrolling through time', 'Backpropagation through time'],
          },
          {
            title: 'Long-range memory',
            subtopics: ['Vanishing gradients', 'LSTM gates', 'GRU', 'Gradient clipping'],
          },
          {
            title: 'Sequence tasks',
            subtopics: ['Classifying a sequence of events', 'Predicting the next event', 'Sequence-to-sequence'],
          },
          {
            title: 'Beyond classic RNNs',
            subtopics: ['1D convolutions for sequences', 'State space models in brief'],
          },
        ],
        project: 'Give the guard a GRU memory that reads the player’s recent actions and picks its response.',
      },
      {
        id: 'transformers',
        number: 8,
        title: 'Attention and Transformers',
        level: 'Intermediate',
        summary: 'The architecture behind modern language and decision models.',
        npcAngle: 'Needed to understand, adapt and shrink the encoder and language models you benchmarked.',
        rqs: ['Q6'],
        sketches: [],
        topics: [
          {
            title: 'Attention',
            subtopics: ['Queries, keys and values', 'Scaled dot-product attention', 'Multi-head attention'],
          },
          {
            title: 'The Transformer block',
            subtopics: ['Positional encodings', 'Residuals and layer norm', 'Feed-forward layers'],
          },
          {
            title: 'Encoders and decoders',
            subtopics: ['Encoder-only models (BERT family)', 'Decoder-only models (GPT family)', 'Encoder-decoder models'],
          },
          {
            title: 'Working with text',
            subtopics: ['Tokenization and BPE', 'Embeddings', 'Why attention cost grows with length'],
          },
        ],
        project: 'Build a tiny Transformer and compare it with your GRU on the same event sequences.',
      },
    ],
  },
  {
    id: 'npc-decisions',
    title: 'Models that decide, remember and speak',
    tagline: 'The core of your thesis: reliable, memory-grounded NPC decisions with dialogue on top.',
    modules: [
      {
        id: 'encoders',
        number: 9,
        title: 'Typed decision models: encoders and classifiers',
        level: 'Intermediate',
        summary:
          'Models that return a choice, a score or a probability that game code can use directly, like GLiClass and Laya.',
        npcAngle:
          'This is the decision engine of your shopkeeper and ragdoll prototypes. Fine-tuning it is the most direct fix for the failures you found.',
        rqs: ['Q6', 'Q1'],
        sketches: ['Sketch I', 'Sketch II', 'Sketch III'],
        topics: [
          {
            title: 'Embeddings',
            subtopics: ['Sentence embeddings', 'Similarity search', 'Bi-encoders vs. cross-encoders'],
          },
          {
            title: 'Text classification',
            subtopics: ['Fine-tuning an encoder for classification', 'Multi-label and multi-task heads', 'Scoring a list of allowed actions'],
          },
          {
            title: 'Zero-shot classification',
            subtopics: [
              'Natural language inference as a classifier',
              'Label-description matching, the GLiClass approach',
              'Why zero-shot models ignore details',
            ],
          },
          {
            title: 'Data for NPC decisions',
            subtopics: [
              'Turning game state into model input: text vs. numbers',
              'Labeling with the simulation itself',
              'Synthetic data and its pitfalls',
            ],
          },
        ],
        project:
          'Fine-tune a small classifier on simulation-labeled ragdoll events and show it now reacts to weight and impact point.',
      },
      {
        id: 'small-language-models',
        number: 10,
        title: 'Small language models',
        level: 'Intermediate',
        summary: 'How language models generate text, and how to adapt small ones such as Qwen3-0.6B and SmolLM2.',
        npcAngle:
          'Turns a chosen action into dialogue in the NPC’s voice, without being allowed to change the decision.',
        rqs: ['Q6', 'Q2'],
        sketches: ['Sketch II', 'Sketch III'],
        topics: [
          {
            title: 'Autoregressive generation',
            subtopics: ['Next-token prediction', 'Temperature, top-k and top-p', 'Why small models copy their prompt'],
          },
          {
            title: 'The small-model landscape',
            subtopics: ['Sizes, memory and speed', 'Open small-model families', 'Instruction vs. base models'],
          },
          {
            title: 'Adapting a model',
            subtopics: ['Prompting with game state', 'Fine-tuning and LoRA', 'Distillation from a larger model'],
          },
          {
            title: 'Controlling output',
            subtopics: [
              'Structured output and constrained decoding',
              'Keeping persona and lore consistent',
              'Guardrails for NPC speech',
            ],
          },
        ],
        project: 'LoRA fine-tune a small model to write a gate guard’s lines so it stops copying the prompt.',
      },
      {
        id: 'non-autoregressive',
        number: 11,
        title: 'Non-autoregressive and fast generation',
        level: 'Advanced',
        summary: 'Generating many tokens at once instead of one at a time.',
        npcAngle: 'Word-by-word generation dominates dialogue latency. Parallel generation attacks it directly.',
        rqs: ['Q1'],
        sketches: ['Sketch II'],
        topics: [
          {
            title: 'Why autoregression is slow',
            subtopics: ['Sequential decoding', 'Latency vs. throughput', 'The KV cache'],
          },
          {
            title: 'Non-autoregressive models',
            subtopics: ['Parallel decoding', 'Masked language models', 'Iterative refinement'],
          },
          {
            title: 'Diffusion for text',
            subtopics: ['Discrete diffusion basics', 'Diffusion language models'],
          },
          {
            title: 'Hybrid speedups',
            subtopics: ['Speculative decoding', 'Short barks vs. full dialogue'],
          },
        ],
        project: 'Compare autoregressive and parallel generation for short NPC lines on speed and quality.',
      },
      {
        id: 'reliability',
        number: 12,
        title: 'Reliable decisions: confidence and fallback',
        level: 'Advanced',
        summary: 'Knowing when a model’s answer can be trusted, and when the game should use a script instead.',
        npcAngle:
          'In your prototypes, confidence came from hand-written rules. Here you learn to measure real confidence and set a fallback threshold.',
        rqs: ['Q5'],
        sketches: ['Sketch I', 'Sketch II'],
        topics: [
          {
            title: 'Calibration',
            subtopics: ['What calibrated confidence means', 'Reliability diagrams and ECE', 'Temperature scaling'],
          },
          {
            title: 'Uncertainty',
            subtopics: ['Model vs. data uncertainty', 'Ensembles and dropout as estimates', 'Detecting unfamiliar inputs'],
          },
          {
            title: 'Acting safely',
            subtopics: [
              'Restricting choices to allowed actions',
              'Thresholds and abstention',
              'Timeouts and graceful fallback',
            ],
          },
          {
            title: 'Testing behavior',
            subtopics: ['Consistency test suites', 'Scenario tests from game history', 'Measuring decision quality, not just accuracy'],
          },
        ],
        project: 'Calibrate your fine-tuned intent classifier and pick a fallback threshold from a reliability diagram.',
      },
      {
        id: 'memory',
        number: 13,
        title: 'Memory-grounded NPCs',
        level: 'Advanced',
        summary: 'Giving a model the right slice of history and world state so its decisions follow what happened.',
        npcAngle: 'The failure that motivates your thesis: decisions that ignore memory. This module tackles it head on.',
        rqs: ['Q2'],
        sketches: ['Sketch II', 'Sketch V'],
        topics: [
          {
            title: 'Representing memory',
            subtopics: ['Event logs vs. summary state', 'Counters, traits and relationship scores', 'Recurrent state vs. prompt context'],
          },
          {
            title: 'Choosing what to remember',
            subtopics: ['Recency, importance and relevance', 'Retrieval of past events', 'Summarizing long histories'],
          },
          {
            title: 'Grounding decisions',
            subtopics: ['Putting history, state and allowed actions together', 'Changing worlds and stale memories', 'Shared memory across NPCs'],
          },
          {
            title: 'Evaluating consistency',
            subtopics: ['Counterfactual histories', 'Contradiction checks', 'Consistency over many turns'],
          },
        ],
        project:
          'Make a gate guard treat a stranger, a wanted criminal and an old friend with a past crime differently, and prove it over a 50-turn test.',
      },
    ],
  },
  {
    id: 'reinforcement-learning',
    title: 'Learning by acting',
    tagline: 'Reinforcement learning, from grid worlds to physically simulated characters.',
    modules: [
      {
        id: 'rl-foundations',
        number: 14,
        title: 'Reinforcement learning foundations',
        level: 'Intermediate',
        summary: 'Learning from reward, step by step, without labeled answers.',
        npcAngle: 'Lets NPCs learn behavior by playing the game instead of being scripted.',
        rqs: ['Q3'],
        sketches: ['Sketch III'],
        topics: [
          {
            title: 'The RL problem',
            subtopics: ['Agents, environments and rewards', 'Markov decision processes', 'Returns and discounting'],
          },
          {
            title: 'Values and policies',
            subtopics: ['Value and action-value functions', 'Bellman equations', 'Dynamic programming'],
          },
          {
            title: 'Learning from experience',
            subtopics: ['Monte Carlo methods', 'Temporal-difference learning', 'Q-learning'],
          },
          {
            title: 'Exploration',
            subtopics: ['Epsilon-greedy', 'Multi-armed bandits', 'Exploration vs. exploitation'],
          },
        ],
        project: 'Train a bandit that picks the adaptive boss’s counters from the player’s habits.',
      },
      {
        id: 'deep-rl',
        number: 15,
        title: 'Deep RL and decision models',
        level: 'Advanced',
        summary: 'Neural policies, learning from demonstrations, and RL framed as sequence modeling.',
        npcAngle: 'Policies that read game numbers directly, with no sentence in between.',
        rqs: ['Q1', 'Q6'],
        sketches: ['Sketch I', 'Sketch III'],
        topics: [
          {
            title: 'Value-based deep RL',
            subtopics: ['DQN', 'Experience replay', 'Target networks'],
          },
          {
            title: 'Policy methods',
            subtopics: ['Policy gradients and REINFORCE', 'Actor-critic', 'PPO'],
          },
          {
            title: 'Learning from data',
            subtopics: ['Imitation learning and behavior cloning', 'Offline RL', 'Decision Transformers'],
          },
          {
            title: 'Game concerns',
            subtopics: ['Reward shaping and reward hacking', 'Self-play', 'Fun, not just optimal'],
          },
        ],
        project: 'Train a PPO policy that chooses the ragdoll’s reaction from the event’s raw numbers.',
      },
      {
        id: 'physics-control',
        number: 16,
        title: 'Physics-driven characters',
        level: 'Advanced',
        summary: 'Learned control for active ragdolls, and how it compares with picking from a list.',
        npcAngle:
          'Your open question: generating reactions with learned control instead of choosing one of seven.',
        rqs: ['Q1', 'Q6'],
        sketches: ['Sketch I'],
        topics: [
          {
            title: 'Simulated bodies',
            subtopics: ['Rigid bodies, joints and motors', 'PD control and stiffness', 'Active ragdolls'],
          },
          {
            title: 'Learning continuous control',
            subtopics: ['Continuous action spaces', 'RL for balance and recovery', 'Training in Unity with ML-Agents'],
          },
          {
            title: 'Learning from motion',
            subtopics: ['Imitating reference motion', 'Reward design for natural movement'],
          },
          {
            title: 'Differentiable simulation',
            subtopics: ['Gradients through physics', 'When it beats RL', 'Its limits with contacts'],
          },
        ],
        project: 'Train a small policy that outputs motor targets for one reaction, and compare it with the decision-model version.',
      },
    ],
  },
  {
    id: 'adaptive-worlds',
    title: 'Adaptive worlds',
    tagline: 'Games that change with the player while keeping their history consistent.',
    modules: [
      {
        id: 'player-modeling',
        number: 17,
        title: 'Player modeling and game directors',
        level: 'Intermediate',
        summary: 'Reading how someone plays, and adjusting encounters and pacing in response.',
        npcAngle: 'The decision layer above single NPCs: the system that decides when the world should change.',
        rqs: ['Q3', 'Q4'],
        sketches: ['Sketch III'],
        topics: [
          {
            title: 'Player modeling',
            subtopics: ['Telemetry and features', 'Clustering play styles', 'Predicting player behavior'],
          },
          {
            title: 'Dynamic difficulty',
            subtopics: ['Flow and challenge targets', 'Difficulty adjustment methods', 'Fairness and readable counters'],
          },
          {
            title: 'Game directors',
            subtopics: ['Pacing and encounter design', 'Budgets for adaptation', 'Respecting world rules and history'],
          },
          {
            title: 'Testing adaptation',
            subtopics: ['Bot players with habits', 'What bots can and cannot tell you'],
          },
        ],
        project: 'Replace the boss’s rule-based director with a learned player model and rerun your bot study.',
      },
      {
        id: 'procedural',
        number: 18,
        title: 'Evolution and procedural generation',
        level: 'Intermediate',
        summary: 'Search and evolution as tools for content and populations that change over time.',
        npcAngle: 'Enemy populations that adapt across playthroughs, and worlds generated to fit the player.',
        rqs: ['Q3'],
        sketches: ['Sketch IV', 'Sketch V'],
        topics: [
          {
            title: 'Evolutionary algorithms',
            subtopics: ['Genomes, fitness and selection', 'Mutation and crossover', 'Neuroevolution'],
          },
          {
            title: 'Procedural generation',
            subtopics: ['Noise and grammars', 'Search-based generation', 'Constraint satisfaction'],
          },
          {
            title: 'Learned generation',
            subtopics: ['Generating content with models', 'Keeping generated content playable'],
          },
          {
            title: 'Agents in simulations',
            subtopics: ['Multi-agent simulation', 'Learned vs. rule-based routing'],
          },
        ],
        project: 'Add neuroevolution to your predator–prey simulation so behavior evolves, not just traits.',
      },
    ],
  },
  {
    id: 'on-device',
    title: 'Running on the player’s device',
    tagline: 'Shrinking models and fitting them inside a game frame.',
    modules: [
      {
        id: 'efficient-models',
        number: 19,
        title: 'Efficient models',
        level: 'Advanced',
        summary: 'Making models smaller and faster while keeping what matters.',
        npcAngle: 'Laya was 1.8 s on CPU. This is how a model goes from too slow to fits the budget.',
        rqs: ['Q1'],
        sketches: ['Sketch I', 'Sketch II'],
        topics: [
          {
            title: 'Measuring cost',
            subtopics: ['Parameters, FLOPs and memory', 'Latency: medians and tail percentiles', 'CPU, GPU and NPU'],
          },
          {
            title: 'Quantization',
            subtopics: ['8-bit and 4-bit weights', 'Post-training quantization', 'Quantization-aware training'],
          },
          {
            title: 'Other compression',
            subtopics: ['Knowledge distillation', 'Pruning', 'Small architectures by design'],
          },
        ],
        project: 'Distill and quantize your intent classifier, and chart size, speed and decision quality.',
      },
      {
        id: 'languages',
        number: 20,
        title: 'Beyond Python: languages and runtimes for real-time AI',
        level: 'Advanced',
        summary:
          'Python trains the model; C++, C#, Rust or the browser runs it. How a model leaves Python and which language runs it where.',
        npcAngle:
          'A game loop has no Python in it. Your NPC’s model has to run in the engine’s own language, in the same process, inside the frame.',
        rqs: ['Q1', 'Q6'],
        sketches: ['Sketch I', 'Sketch II'],
        topics: [
          {
            title: 'The two-language pattern',
            subtopics: [
              'Why Python is slow but still wins for training',
              'Training in Python, inference in a compiled runtime',
              'Where time really goes: interpreter, copies, kernels',
              'Out-of-process servers (Ollama) vs. in-process inference',
            ],
          },
          {
            title: 'Leaving Python: model formats',
            subtopics: [
              'torch.export and exporting to ONNX',
              'GGUF for language models',
              'ExecuTorch .pte files for mobile and edge',
              'Checking the exported model matches the original',
            ],
          },
          {
            title: 'C++: the industry default',
            subtopics: [
              'ONNX Runtime C++ API',
              'llama.cpp for small language models',
              'LibTorch and ExecuTorch',
              'TensorRT and vendor SDKs such as NVIDIA’s in-game inference SDK',
            ],
          },
          {
            title: 'C# and game engines',
            subtopics: [
              'Unity Sentis / Inference Engine from C#',
              'Burst CPU vs. GPU compute inference',
              'Unreal’s Neural Network Engine (NNE) runtimes',
            ],
          },
          {
            title: 'Rust, Mojo and the browser',
            subtopics: [
              'Rust: Candle and Burn',
              'Mojo: Python-like syntax compiled for speed',
              'JavaScript: ONNX Runtime Web, Transformers.js and WebLLM on WebGPU',
            ],
          },
          {
            title: 'Under the hood',
            subtopics: [
              'What a GPU kernel is',
              'CUDA and Triton in brief',
              'Memory layout, batching and threading',
            ],
          },
        ],
        project:
          'Export the intent classifier from PyTorch to ONNX, run it from C# and from C++, and get each decision under 5 ms on the CPU.',
      },
      {
        id: 'deployment',
        number: 21,
        title: 'Running models inside a game',
        level: 'Advanced',
        summary: 'Wiring inference into a live game loop, and measuring what it costs the frame.',
        npcAngle: 'Where response time, memory use and frame times are actually measured.',
        rqs: ['Q1'],
        sketches: ['Sketch I', 'Sketch II'],
        topics: [
          {
            title: 'Frame budgets',
            subtopics: ['16.7 ms at 60 fps, and who else needs it', 'Frame-time profiling in Unity', 'Warm-up and first-run stalls'],
          },
          {
            title: 'Integration',
            subtopics: ['Async inference off the main thread', 'Running once per event, not every frame', 'Spreading work across frames', 'Timeouts and fallbacks'],
          },
          {
            title: 'Sharing the hardware',
            subtopics: ['GPU contention with rendering', 'VRAM budgets', 'Testing under CPU and GPU load'],
          },
          {
            title: 'Local vs. cloud',
            subtopics: ['Latency, cost and privacy', 'Handling delay and lost connections'],
          },
        ],
        project: 'Run your fine-tuned classifier inside Unity and measure its effect on frame times under load.',
      },
    ],
  },
  {
    id: 'research',
    title: 'Research and capstone',
    tagline: 'Turning prototypes into evidence, and into a thesis.',
    modules: [
      {
        id: 'research-methods',
        number: 22,
        title: 'Research methods for game AI',
        level: 'Intermediate',
        summary: 'Designing experiments and player studies that answer your questions convincingly.',
        npcAngle: 'How you will show that a model is better, not just different.',
        rqs: ['Q4', 'Q1'],
        sketches: ['Sketch III'],
        topics: [
          {
            title: 'Experiments',
            subtopics: ['Baselines and ablations', 'Seeds, repeats and variance', 'Reporting latency fairly'],
          },
          {
            title: 'Statistics for comparisons',
            subtopics: ['Confidence intervals', 'Significance tests', 'Effect sizes'],
          },
          {
            title: 'Player studies',
            subtopics: ['Within- vs. between-subjects designs', 'Questionnaires for enjoyment and believability', 'Ethics and consent'],
          },
          {
            title: 'Research skills',
            subtopics: ['Reading papers efficiently', 'Reproducing a result', 'Writing up findings'],
          },
        ],
        project: 'Write a study plan comparing adaptive and scripted bosses, with sample size and analysis.',
      },
      {
        id: 'capstone',
        number: 23,
        title: 'Capstone: an NPC that remembers and adapts',
        level: 'Advanced',
        summary: 'One prototype, rebuilt with everything above and evaluated like a thesis chapter.',
        npcAngle: 'The end goal: an on-device NPC measured on latency, consistency and adaptability.',
        rqs: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6'],
        sketches: ['Sketch I', 'Sketch II'],
        topics: [
          {
            title: 'The build',
            subtopics: ['A fine-tuned, calibrated decision model', 'Memory-grounded inputs', 'Small-model dialogue', 'Rules as fallback'],
          },
          {
            title: 'The evaluation',
            subtopics: ['Latency against a 200 ms budget', 'Behavioral consistency tests', 'Adaptability across sessions'],
          },
          {
            title: 'The write-up',
            subtopics: ['A short paper-style report', 'A demo for your applications'],
          },
        ],
        project: 'Ship a playable on-device NPC and a paper-style report that answers at least two of Q1–Q6.',
      },
    ],
  },
]

export const allModules = parts.flatMap((p) => p.modules)
