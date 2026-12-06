// The course roadmap. Every lesson page will hang off these ids later.

export type Topic = {
  title: string
  subtopics: string[]
}

export type Module = {
  id: string
  number: number
  title: string
  summary: string
  /** How this module feeds the end goal: on-device models driving dynamic NPCs. */
  npcAngle: string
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

export const course = {
  title: 'On-Device AI for Dynamic NPCs',
  subtitle:
    'A hands-on refresher in AI and ML, rebuilt from the fundamentals toward one goal: small models that run inside a game and make its characters think.',
  goal:
    'By the end you should be able to train a small decision, sequence or language model, shrink it to fit a frame budget, run it on-device, and wire it into an NPC that perceives, remembers, decides and speaks.',
}

export const parts: Part[] = [
  {
    id: 'foundations',
    title: 'Foundations',
    tagline: 'The math and core ideas everything else stands on.',
    modules: [
      {
        id: 'orientation',
        number: 0,
        title: 'Orientation: the NPC problem',
        summary:
          'What makes an NPC feel alive, how game AI does it today, and where learned models fit in.',
        npcAngle:
          'Sets the target: every later module is judged by whether it helps an NPC act better within a real-time budget.',
        topics: [
          {
            title: 'Classic game AI',
            subtopics: [
              'Finite state machines',
              'Behavior trees',
              'Utility AI',
              'Goal-oriented action planning (GOAP)',
              'Pathfinding and steering in brief',
            ],
          },
          {
            title: 'Where learning helps',
            subtopics: [
              'Scripted vs. learned behavior',
              'Adaptivity, variety and believability',
              'Hybrid designs: learned models inside a classic loop',
            ],
          },
          {
            title: 'On-device constraints',
            subtopics: [
              'Frame budgets and latency',
              'Memory and model size',
              'Determinism, testing and control',
              'Privacy and offline play',
            ],
          },
          {
            title: 'Toolkit setup',
            subtopics: ['Python and notebooks', 'NumPy', 'PyTorch', 'How this course is laid out'],
          },
        ],
        project: 'Build a tiny utility-AI NPC as the baseline every learned model must beat.',
      },
      {
        id: 'math',
        number: 1,
        title: 'Math refresher',
        summary: 'Just enough linear algebra, calculus and probability to read and build models.',
        npcAngle:
          'Vectors describe game state, gradients train behavior, probabilities describe uncertain choices.',
        topics: [
          {
            title: 'Linear algebra',
            subtopics: [
              'Vectors, norms and dot products',
              'Matrices and matrix multiplication',
              'Linear maps and shapes',
              'Eigenvectors and SVD, intuitively',
            ],
          },
          {
            title: 'Calculus',
            subtopics: [
              'Derivatives and partial derivatives',
              'The chain rule',
              'Gradients and the Jacobian',
              'Optimization as walking downhill',
            ],
          },
          {
            title: 'Probability and statistics',
            subtopics: [
              'Random variables and distributions',
              'Expectation and variance',
              "Bayes' rule",
              'Maximum likelihood',
            ],
          },
          {
            title: 'Information theory',
            subtopics: ['Entropy', 'Cross-entropy', 'KL divergence', 'Why these become loss functions'],
          },
        ],
        project: 'Implement gradient descent from scratch in NumPy and fit a line, then a curve.',
      },
      {
        id: 'ml-fundamentals',
        number: 2,
        title: 'Machine learning fundamentals',
        summary: 'The core loop of learning from data, and how to tell if it worked.',
        npcAngle:
          'Every NPC model, from a decision tree to a language model, is trained and judged with this loop.',
        topics: [
          {
            title: 'Framing problems',
            subtopics: [
              'Supervised, unsupervised and reinforcement learning',
              'Regression vs. classification',
              'Features and labels from game telemetry',
            ],
          },
          {
            title: 'Training',
            subtopics: ['Loss functions', 'Gradient descent and its variants', 'Learning rate'],
          },
          {
            title: 'Generalization',
            subtopics: [
              'Train, validation and test splits',
              'Overfitting and underfitting',
              'Bias and variance',
              'Regularization',
            ],
          },
          {
            title: 'Evaluation',
            subtopics: ['Accuracy, precision, recall, F1', 'Confusion matrices', 'Cross-validation'],
          },
        ],
        project: 'Predict a player action from logged game state with logistic regression.',
      },
      {
        id: 'decision-models',
        number: 3,
        title: 'Classical decision models',
        summary: 'Small, fast, explainable models that make choices from features.',
        npcAngle:
          'Tiny and interpretable: a decision tree can replace a hand-written behavior tree and still run in microseconds.',
        topics: [
          {
            title: 'Decision trees',
            subtopics: ['Splitting criteria: Gini and entropy', 'Depth and pruning', 'Reading a tree as rules'],
          },
          {
            title: 'Ensembles',
            subtopics: ['Random forests', 'Gradient boosting', 'Trading size for accuracy'],
          },
          {
            title: 'Other compact models',
            subtopics: ['k-nearest neighbors', 'Naive Bayes', 'Linear and logistic models'],
          },
          {
            title: 'Unsupervised tools',
            subtopics: ['k-means clustering', 'PCA', 'Clustering player styles'],
          },
        ],
        project: 'Learn an NPC combat policy as a decision tree from recorded play, then export it as rules.',
      },
    ],
  },
  {
    id: 'neural-networks',
    title: 'Neural networks',
    tagline: 'From a single neuron to sequence models with memory.',
    modules: [
      {
        id: 'nn-basics',
        number: 4,
        title: 'Neural network basics',
        summary: 'How networks compute, and how backpropagation trains them.',
        npcAngle:
          'Neural nets are the building block of every learned policy, memory and dialogue model later on.',
        topics: [
          {
            title: 'The building blocks',
            subtopics: ['Perceptron', 'Multilayer perceptron', 'Activation functions'],
          },
          {
            title: 'Backpropagation',
            subtopics: ['Computation graphs', 'Backprop by hand', 'Automatic differentiation'],
          },
          {
            title: 'Making training work',
            subtopics: [
              'Weight initialization',
              'Optimizers: SGD, momentum, Adam',
              'Normalization layers',
              'Dropout',
            ],
          },
        ],
        project: 'Write a tiny autograd engine, then train an MLP with it.',
      },
      {
        id: 'training-practice',
        number: 5,
        title: 'Training in practice with PyTorch',
        summary: 'The everyday craft of building, training and debugging models.',
        npcAngle: 'The workflow you will use for every NPC model you train.',
        topics: [
          {
            title: 'PyTorch essentials',
            subtopics: ['Tensors and devices', 'Modules and parameters', 'Datasets and data loaders'],
          },
          {
            title: 'The training loop',
            subtopics: ['Forward, loss, backward, step', 'Checkpoints', 'Learning rate schedules'],
          },
          {
            title: 'Debugging models',
            subtopics: [
              'Overfit one batch first',
              'Reading loss curves',
              'Exploding and vanishing gradients',
            ],
          },
          {
            title: 'Experiments',
            subtopics: ['Hyperparameter search', 'Tracking runs', 'Reproducibility and seeds'],
          },
        ],
        project: 'Train a small network to imitate an NPC from recorded game states in PyTorch.',
      },
      {
        id: 'sequence-models',
        number: 6,
        title: 'Sequence models: RNNs, LSTMs and GRUs',
        summary: 'Models that carry state over time.',
        npcAngle:
          'A recurrent hidden state is a cheap, constant-size memory: ideal for an NPC that remembers what just happened.',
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
            subtopics: ['Sequence classification', 'Sequence-to-sequence', 'Character-level generation'],
          },
          {
            title: 'Beyond classic RNNs',
            subtopics: ['1D convolutions for sequences', 'State space models in brief'],
          },
        ],
        project: 'Give an NPC a GRU memory that predicts the player’s next move from recent history.',
      },
      {
        id: 'transformers',
        number: 7,
        title: 'Attention and Transformers',
        summary: 'The architecture behind modern language models.',
        npcAngle: 'Needed to understand, shrink and run small language models on-device.',
        topics: [
          {
            title: 'Attention',
            subtopics: ['Queries, keys and values', 'Scaled dot-product attention', 'Multi-head attention'],
          },
          {
            title: 'The Transformer block',
            subtopics: [
              'Positional encodings',
              'Residuals and layer norm',
              'Feed-forward layers',
              'Encoder vs. decoder',
            ],
          },
          {
            title: 'Working with text',
            subtopics: ['Tokenization and BPE', 'Embeddings', 'The KV cache'],
          },
          {
            title: 'Cost',
            subtopics: ['Why attention is quadratic', 'Efficient attention variants'],
          },
        ],
        project: 'Build a tiny character-level Transformer and compare it with your RNN.',
      },
    ],
  },
  {
    id: 'language-models',
    title: 'Language models',
    tagline: 'Small models that can talk, and ways to make them fast.',
    modules: [
      {
        id: 'small-language-models',
        number: 8,
        title: 'Small language models',
        summary: 'How language models generate text, and how to adapt small ones.',
        npcAngle:
          'Unscripted dialogue that reacts to game state, running locally with no server.',
        topics: [
          {
            title: 'Autoregressive generation',
            subtopics: ['Next-token prediction', 'Greedy, temperature, top-k and top-p sampling', 'Stopping and length control'],
          },
          {
            title: 'The small-model landscape',
            subtopics: ['What "small" means in parameters and memory', 'Open small-model families', 'Scaling laws in brief'],
          },
          {
            title: 'Adapting a model',
            subtopics: ['Fine-tuning', 'LoRA and parameter-efficient tuning', 'Instruction tuning', 'Knowledge distillation'],
          },
          {
            title: 'Controlling output',
            subtopics: [
              'Prompting with game state',
              'Persona and lore consistency',
              'Constrained and structured output',
              'Guardrails for NPC speech',
            ],
          },
        ],
        project: 'Fine-tune a small model to speak as one NPC and answer from a game-state prompt.',
      },
      {
        id: 'non-autoregressive',
        number: 9,
        title: 'Non-autoregressive and fast generation',
        summary: 'Generating many tokens at once instead of one at a time.',
        npcAngle:
          'One token per step is often too slow for a game frame. Parallel generation cuts latency.',
        topics: [
          {
            title: 'Why autoregression is slow',
            subtopics: ['Sequential decoding', 'Latency vs. throughput'],
          },
          {
            title: 'Non-autoregressive models',
            subtopics: ['Parallel decoding', 'Masked language models', 'Iterative refinement', 'The multimodality problem'],
          },
          {
            title: 'Diffusion for text',
            subtopics: ['Discrete diffusion basics', 'Diffusion language models'],
          },
          {
            title: 'Hybrid speedups',
            subtopics: ['Speculative decoding', 'Draft and verify', 'Picking a method for a game'],
          },
        ],
        project: 'Compare autoregressive and parallel generation for short NPC barks on speed and quality.',
      },
    ],
  },
  {
    id: 'reinforcement-learning',
    title: 'Reinforcement learning',
    tagline: 'Agents that learn by acting in a world.',
    modules: [
      {
        id: 'rl-foundations',
        number: 10,
        title: 'RL foundations',
        summary: 'Learning from reward, step by step, without a teacher.',
        npcAngle: 'NPCs can learn behavior by playing the game instead of being scripted.',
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
            subtopics: ['Monte Carlo methods', 'Temporal-difference learning', 'Q-learning and SARSA'],
          },
          {
            title: 'Exploration',
            subtopics: ['Epsilon-greedy', 'Multi-armed bandits', 'Exploration vs. exploitation'],
          },
        ],
        project: 'Train a tabular Q-learning NPC to navigate and forage in a grid world.',
      },
      {
        id: 'deep-rl',
        number: 11,
        title: 'Deep RL and decision models',
        summary: 'Neural policies, learning from demonstrations, and RL framed as sequence modeling.',
        npcAngle:
          'Learned policies for NPCs that adapt to the player, and decision models trained from logged play.',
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
            subtopics: [
              'Imitation learning and behavior cloning',
              'Offline RL',
              'Decision Transformers: RL as sequence modeling',
            ],
          },
          {
            title: 'Game-specific concerns',
            subtopics: [
              'Reward shaping and reward hacking',
              'Self-play and multi-agent RL',
              'Keeping behavior fun, not just optimal',
            ],
          },
        ],
        project: 'Train an NPC with PPO in a small game environment, then distill it into a tiny policy.',
      },
    ],
  },
  {
    id: 'on-device',
    title: 'On-device AI',
    tagline: 'Making models small and fast enough to ship inside a game.',
    modules: [
      {
        id: 'efficient-models',
        number: 12,
        title: 'Efficient models',
        summary: 'Shrinking models while keeping what matters.',
        npcAngle: 'Every model has to fit next to rendering, physics and audio in one frame.',
        topics: [
          {
            title: 'Measuring cost',
            subtopics: ['Parameters, FLOPs and memory', 'Latency profiling', 'CPU, GPU and NPU differences'],
          },
          {
            title: 'Quantization',
            subtopics: ['Int8 and 4-bit', 'Post-training quantization', 'Quantization-aware training'],
          },
          {
            title: 'Other compression',
            subtopics: ['Pruning', 'Distillation for size', 'Efficient small architectures'],
          },
        ],
        project: 'Quantize and distill an earlier model and chart size, speed and accuracy.',
      },
      {
        id: 'deployment',
        number: 13,
        title: 'Deployment runtimes',
        summary: 'Getting a trained model running in a game engine, browser or phone.',
        npcAngle: 'The bridge from a notebook to a shipped NPC.',
        topics: [
          {
            title: 'Model formats',
            subtopics: ['Exporting to ONNX', 'GGUF and llama.cpp', 'Core ML and LiteRT'],
          },
          {
            title: 'Runtimes',
            subtopics: ['ONNX Runtime', 'Running in the browser with WebGPU', 'Mobile runtimes'],
          },
          {
            title: 'Game engines',
            subtopics: ['Unity inference options', 'Unreal neural network engine', 'Custom C++ inference'],
          },
          {
            title: 'Integration',
            subtopics: ['Async and batched inference', 'Threading and frame scheduling', 'Fallbacks when a model is slow'],
          },
        ],
        project: 'Run one of your models live in the browser and drive an on-screen character with it.',
      },
    ],
  },
  {
    id: 'capstone',
    title: 'Capstone: dynamic NPCs',
    tagline: 'Putting it all together, and turning it into research.',
    modules: [
      {
        id: 'npc-architecture',
        number: 14,
        title: 'Designing a learning NPC',
        summary: 'An architecture that combines classic game AI with learned models.',
        npcAngle: 'This is the target system the whole course builds toward.',
        topics: [
          {
            title: 'The NPC loop',
            subtopics: ['Perception', 'Memory', 'Decision', 'Action', 'Dialogue'],
          },
          {
            title: 'Hybrid control',
            subtopics: ['Learned models inside behavior trees', 'Designer overrides', 'Safety rails'],
          },
          {
            title: 'Evaluating "dynamic"',
            subtopics: ['Variety and believability metrics', 'Playtesting', 'Performance budgets'],
          },
        ],
        project: 'Design document for your NPC: which model goes where, and its budget.',
      },
      {
        id: 'capstone-build',
        number: 15,
        title: 'Capstone build and research skills',
        summary: 'Build the NPC, then write it up the way a researcher would.',
        npcAngle: 'A finished demo plus a write-up you can show in MS applications.',
        topics: [
          {
            title: 'The build',
            subtopics: ['An RL or decision-model policy', 'A recurrent memory', 'Small-model dialogue', 'Running fully on-device'],
          },
          {
            title: 'Research skills',
            subtopics: ['Reading papers efficiently', 'Reproducing a result', 'Designing ablations', 'Writing up findings'],
          },
        ],
        project: 'Ship a playable demo with an on-device NPC, plus a short paper-style report.',
      },
    ],
  },
]

export const allModules = parts.flatMap((p) => p.modules)
