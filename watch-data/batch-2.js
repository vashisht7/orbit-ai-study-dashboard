/* Orbit Watch — Batch 2: Chapters 07–12 (Training Loop, Autograd, Attention, Transformer, RoPE & KV Cache, Decoding & Inference) */
window.WATCH_EPISODES = (window.WATCH_EPISODES || []).concat([
  /* ==================== CHAPTER 07 ==================== */
  {
    id: '07',
    orbitLesson: '07',
    part: 'Make a model you can see',
    badge: 'Chapter 07',
    accent: '#4ade80',
    duration: '~3.5 min',
    title: 'The training loop, batches and honest evaluation',
    summary: 'Forward pass, loss, backward gradients, mini-batch noise averaging, and held-out validation to catch memorization.',
    scenes: [
      {
        title: 'Why one example at a time whipsaws your weights',
        caption: 'Single-example updates are noisy and erratic; full-dataset updates are painfully slow. Mini-batches find the sweet spot.',
        narration: 'Suppose you are hiking down a foggy mountain and you ask one random pebble under your boot which way is downhill. One step tells you to go left; the next tells you to go sharply right. That is what happens when a neural network updates its weights after every single training example. Each individual sentence pulls the weights in a noisy, conflicting direction. On the flip side, if you inspect every single example in a billion-token dataset before taking even one step, your direction is super smooth, but you will wait hours just to move an inch. Training at scale needs a middle ground that is both fast and steady.',
        visual: {
          type: 'svg',
          markup: `<svg viewBox="0 0 640 220" role="img" aria-label="Single example noisy path vs mini-batch smooth path">
            <rect x="14" y="14" width="292" height="192" rx="14" fill="#0a0f15" stroke="#fb7185" stroke-opacity="0.45"/>
            <text x="32" y="40" fill="#fb7185" font-size="13" font-weight="700">Batch size = 1 (Noisy zig-zag)</text>
            <ellipse cx="242" cy="142" rx="46" ry="26" fill="none" stroke="#334155" stroke-dasharray="4 3"/>
            <ellipse cx="242" cy="142" rx="22" ry="12" fill="none" stroke="#4ade80" stroke-opacity="0.6"/>
            <circle cx="242" cy="142" r="5" fill="#4ade80" class="v-pulse"/>
            <polyline points="48,166 96,84 128,172 164,98 198,164 226,120 242,142" fill="none" stroke="#fb7185" stroke-width="2.5" class="v-dash"/>
            <circle cx="48" cy="166" r="5" fill="#f8fafc"/>
            <text x="32" y="192" fill="#94a3b8" font-size="11">Each example pulls weights in a different direction</text>

            <rect x="334" y="14" width="292" height="192" rx="14" fill="#0a0f15" stroke="#4ade80" stroke-opacity="0.55"/>
            <text x="352" y="40" fill="#4ade80" font-size="13" font-weight="700">Mini-batch B = 32 (Steady descent)</text>
            <ellipse cx="562" cy="142" rx="46" ry="26" fill="none" stroke="#334155" stroke-dasharray="4 3"/>
            <ellipse cx="562" cy="142" rx="22" ry="12" fill="none" stroke="#4ade80" stroke-opacity="0.7"/>
            <circle cx="562" cy="142" r="6" fill="#4ade80" class="v-pulse"/>
            <path d="M 368 164 Q 445 148 562 142" fill="none" stroke="#4ade80" stroke-width="3" class="v-dash"/>
            <circle cx="368" cy="164" r="5" fill="#f8fafc"/>
            <text x="352" y="192" fill="#94a3b8" font-size="11">Noise cancels out; GPUs parallelize all 32 at once</text>
          </svg>`
        }
      },
      {
        title: 'The four-beat heartbeat of every training step',
        caption: 'Every modern model — from a tiny classifier to a frontier LLM — trains by repeating the exact same 4-stage loop.',
        narration: 'Here is the breakthrough that powers all of deep learning: you grab a small mini-batch of examples — say thirty-two or sixty-four — and run them through the exact same four-beat heartbeat. Beat one: the forward pass turns inputs into predictions. Beat two: the loss function scores how wrong those predictions are as a single scalar number. Beat three: the backward pass computes a gradient for every weight, telling us which direction increases the error. Beat four: the optimizer nudges every weight slightly in the opposite direction, and then we zero out the gradients before the next beat.',
        visual: {
          type: 'flow',
          nodes: [
            { icon: '📦', label: 'Mini-Batch', sub: 'B examples (X, Y)', color: '#38bdf8' },
            { icon: '➔', label: 'Forward Pass', sub: 'Predict logits ŷ', color: '#a78bfa' },
            { icon: '🎯', label: 'Loss L', sub: 'Single error score', color: '#fbbf24' },
            { icon: '↩', label: 'Backward ∇L', sub: 'Credit per weight', color: '#fb7185' },
            { icon: '⚙', label: 'Optimizer Step', sub: 'θ ← θ − η·∇L', color: '#4ade80' }
          ],
          packet: 'Repeat: zero_grad() → forward → loss → backward() → step()'
        }
      },
      {
        title: 'Tracing one mini-batch of 4 examples with real numbers',
        caption: 'Averaging 4 individual gradients cancels conflicting noise while keeping the true downhill signal intact.',
        narration: 'Let us trace real numbers through one step with a mini-batch of four examples and a weight currently sitting at 1.00. In the forward pass, the model scores all four examples in parallel and gets an average cross-entropy loss of 0.84. During the backward pass, example one says the gradient is minus 0.60, example two says plus 0.12, example three says minus 0.44, and example four says minus 0.32. Notice example two disagreed with the others! When we average all four, the noise partially cancels and we get minus 0.31. With a learning rate of 0.1, the optimizer subtracts negative 0.031, nudging our weight cleanly from 1.00 to 1.031.',
        visual: {
          type: 'timeline',
          steps: [
            { time: 'Step 1', label: 'Forward pass (B = 4)', status: 'active', detail: '4 prompts run in parallel → predicted probs [0.38, 0.51, 0.42, 0.46]' },
            { time: 'Step 2', label: 'Compute batch loss', status: 'gate', detail: 'Mean cross-entropy L = 0.84 (lower is better)' },
            { time: 'Step 3', label: 'Backward gradients', status: 'active', detail: 'Per-example grads: [-0.60, +0.12, -0.44, -0.32] → mean = -0.31' },
            { time: 'Step 4', label: 'Optimizer update (η = 0.1)', status: 'ok', detail: 'w_new = 1.000 − 0.1 × (-0.31) = 1.031 → zero_grad()' }
          ]
        }
      },
      {
        title: 'The mini-batch update equation made concrete',
        caption: 'Averaging over B examples shrinks gradient variance by 1/B while turning the step into one fast matrix multiply.',
        narration: 'To write this cleanly in math, our goal is one rule that updates every parameter vector theta using the average slope of the loss across our mini-batch. Theta at step t plus one equals theta at step t, minus the learning rate eta, times one over B times the sum of each example’s gradient. Plugging in our worked numbers: theta starts at 1.00, eta is 0.1, B is 4, and the sum of the four gradients is minus 1.24. Dividing by 4 gives minus 0.31, multiplying by 0.1 gives minus 0.031, and subtracting a negative moves theta up to 1.031 — one calm, reliable step downhill.',
        formula: '\\theta_{t+1} = \\theta_t - \\eta \\cdot \\frac{1}{B} \\sum_{i=1}^{B} \\nabla_\\theta \\mathcal{L}(x_i, y_i)',
        formulaNote: 'θ: model weights · η: learning rate (step size) · B: mini-batch size · ∇L: gradient for example i. Example: 1.00 − 0.1 × (−1.24 / 4) = 1.031.',
        visual: {
          type: 'curve',
          kind: 'loss_ball',
          xLabel: 'Weight value θ',
          yLabel: 'Mini-batch Loss L(θ)',
          annotation: 'Mean grad = −0.31 → Δθ = +0.031'
        }
      },
      {
        title: 'When training loss lies: held-out validation exposes memorization',
        caption: 'A model with enough parameters can memorize the training set while getting worse on real unseen data.',
        narration: 'Now turn the training-steps knob up and watch a classic trap appear. As epochs roll by, the green training loss curve keeps falling toward zero. If you only watch training loss, you will think you built a genius. But now evaluate the exact same checkpoint on a held-out validation set — examples the optimizer never got to see. At first, both curves fall together: the model is learning general patterns. Then right at the yellow dashed line, the red validation loss bends upward while training loss keeps dropping. The model stopped generalizing and started memorizing quirks of the training rows. That inflection point is your best checkpoint.',
        visual: {
          type: 'curve',
          kind: 'train_val',
          xLabel: 'Training Steps / Epochs',
          yLabel: 'Cross-Entropy Loss',
          annotation: 'Stop or checkpoint where Val Loss bottoms out'
        }
      },
      {
        title: 'Production discipline: honest splits & gradient accumulation',
        caption: 'In real AI systems, leaked validation data ruins metrics, and gradient accumulation lets small GPUs simulate huge batches.',
        narration: 'In production engineering — whether you are fine-tuning a local NoteEchoes model on Apple Silicon with MLX or training an enterprise classifier — two habits separate real gains from illusions. First, split your validation data by user, document, or time, never by randomly shuffling sentences from the same note; otherwise near-duplicate text leaks across the split and hides overfitting. Second, when your GPU or unified memory only fits batch size 4, use gradient accumulation: run 8 mini-batches before calling optimizer.step(), giving you the exact math of batch size 32 without running out of RAM. Always test for train-validation leakage before celebrating a low loss.',
        visual: {
          type: 'compare',
          left: {
            title: 'Honest Training Pipeline',
            badge: 'SHIP THIS',
            color: '#4ade80',
            points: [
              'Split by document/user/time before any preprocessing',
              'Track train loss AND held-out val loss every N steps',
              'Use gradient accumulation when VRAM caps batch size',
              'Save the lowest val-loss checkpoint, not the last one'
            ]
          },
          right: {
            title: 'Silent Failure Modes',
            badge: 'TEST FOR THIS',
            color: '#fb7185',
            points: [
              'Random sentence split leaks same note into train & val',
              'Forgetting zero_grad() silently explodes step sizes',
              'Tuning hyperparameters on the test set invalidates eval',
              'Unshuffled ordered batches cause cyclic loss spikes'
            ]
          }
        }
      }
    ]
  },

  /* ==================== CHAPTER 08 ==================== */
  {
    id: '08',
    orbitLesson: '08',
    part: 'Build the language model',
    badge: 'Chapter 08',
    accent: '#a78bfa',
    duration: '~4 min',
    title: 'Neural networks and autograd, one layer at a time',
    summary: 'Why linear layers collapse without nonlinearities, how computation graphs record math, and how reverse-mode autograd backpropagates credit.',
    scenes: [
      {
        title: 'Why stacking linear layers collapses into one flat line',
        caption: 'Without a nonlinearity between layers, W₂(W₁x) mathematically collapses into a single matrix W_eff · x.',
        narration: 'Suppose you want a neural network to understand subtle patterns in language, so you stack ten matrix multiplications in a row. Surely ten layers are ten times smarter than one, right? Actually, no! Matrix multiplication is associative: multiplying x by W1 and then by W2 is algebraically identical to multiplying x by one combined matrix W-effective. Ten linear layers collapse into a single flat hyperplane. They cannot even solve a simple XOR puzzle where two diagonal corners belong to one class and the other two belong to another. Depth only buys you power if you bend the space between layers.',
        visual: {
          type: 'svg',
          markup: `<svg viewBox="0 0 640 220" role="img" aria-label="Linear collapse vs nonlinear boundary">
            <rect x="16" y="16" width="290" height="188" rx="14" fill="#0a0f15" stroke="#fb7185" stroke-opacity="0.5"/>
            <text x="34" y="42" fill="#fb7185" font-size="13" font-weight="700">Linear × Linear = Still Linear</text>
            <text x="34" y="64" fill="#cbd5e1" font-size="12" font-family="ui-monospace,monospace">W₂(W₁x) = (W₂W₁)x = W_eff·x</text>
            <circle cx="95" cy="108" r="9" fill="#4ade80"/><circle cx="225" cy="168" r="9" fill="#4ade80"/>
            <circle cx="225" cy="108" r="9" fill="#38bdf8"/><circle cx="95" cy="168" r="9" fill="#38bdf8"/>
            <line x1="60" y1="138" x2="262" y2="138" stroke="#fb7185" stroke-width="2.5" stroke-dasharray="6 4"/>
            <text x="160" y="194" text-anchor="middle" fill="#94a3b8" font-size="11">No single straight line can separate XOR</text>

            <rect x="334" y="16" width="290" height="188" rx="14" fill="#0a0f15" stroke="#a78bfa" stroke-opacity="0.6"/>
            <text x="352" y="42" fill="#a78bfa" font-size="13" font-weight="700">Add Nonlinearity (ReLU / GELU)</text>
            <text x="352" y="64" fill="#cbd5e1" font-size="12" font-family="ui-monospace,monospace">W₂ · ReLU(W₁x + b₁) + b₂</text>
            <circle cx="415" cy="108" r="9" fill="#4ade80"/><circle cx="545" cy="168" r="9" fill="#4ade80"/>
            <circle cx="545" cy="108" r="9" fill="#38bdf8"/><circle cx="415" cy="168" r="9" fill="#38bdf8"/>
            <path d="M 380 124 Q 480 80 578 152" fill="none" stroke="#a78bfa" stroke-width="2.5" class="v-dash"/>
            <path d="M 380 156 Q 480 198 578 124" fill="none" stroke="#a78bfa" stroke-width="2.5" class="v-dash"/>
            <text x="480" y="194" text-anchor="middle" fill="#94a3b8" font-size="11">Folding space lets layers carve curved regions</text>
          </svg>`
        }
      },
      {
        title: 'Adding a bend: ReLU and GELU unlock universal curves',
        caption: 'A simple element-wise bend like ReLU or smooth GELU lets stacked layers compose creases into any complex function.',
        narration: 'Here is the geometric magic of an activation function. Take ReLU: if a neuron’s value is negative, clamp it to zero; if it is positive, leave it alone. That tiny hinge folds space along a crease. Stack a second layer on top, and you can combine hinges into valleys, islands, and intricate decision boundaries. Modern Transformers usually upgrade ReLU to GELU or SiLU — smooth curves that gently damp negative values instead of snapping them flat to zero, so gradients keep flowing cleanly even near zero. One tiny nonlinear bend per layer turns dull linear algebra into a universal function approximator.',
        visual: {
          type: 'svg',
          markup: `<svg viewBox="0 0 640 220" role="img" aria-label="ReLU and GELU activation curves">
            <rect x="18" y="16" width="290" height="188" rx="14" fill="#182430" stroke="#38bdf8" stroke-opacity="0.45"/>
            <text x="36" y="42" fill="#38bdf8" font-size="13" font-weight="700">ReLU(x) = max(0, x)</text>
            <line x1="48" y1="146" x2="280" y2="146" stroke="#475569" stroke-width="1.2"/>
            <line x1="164" y1="62" x2="164" y2="178" stroke="#475569" stroke-width="1.2"/>
            <polyline points="54,146 164,146 266,68" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="164" cy="146" r="5" fill="#fbbf24" class="v-pulse"/>
            <text x="36" y="192" fill="#94a3b8" font-size="11">Sharp hinge at 0 · fast, but dead if x &lt; 0</text>

            <rect x="332" y="16" width="290" height="188" rx="14" fill="#182430" stroke="#a78bfa" stroke-opacity="0.55"/>
            <text x="350" y="42" fill="#a78bfa" font-size="13" font-weight="700">GELU(x) ≈ x · Φ(x)</text>
            <line x1="362" y1="146" x2="594" y2="146" stroke="#475569" stroke-width="1.2"/>
            <line x1="478" y1="62" x2="478" y2="178" stroke="#475569" stroke-width="1.2"/>
            <path d="M 368 146 C 420 146 446 158 478 146 C 510 132 544 96 580 68" fill="none" stroke="#a78bfa" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="478" cy="146" r="5" fill="#4ade80" class="v-pulse"/>
            <text x="350" y="192" fill="#94a3b8" font-size="11">Smooth dip below 0 · standard in GPT / LLMs</text>
          </svg>`
        }
      },
      {
        title: 'Inside autograd: forward values right, gradients left',
        caption: 'Autograd records every elementary op into a computation graph, then walks backward to assign credit to every weight.',
        narration: 'Now, if a network has millions of weights behind nested bends, how do we know which way to nudge every single weight? Enter reverse-mode autograd. Watch this tiny computation graph. On the forward pass, blue arrows carry numbers left to right: x equals 2.0 times weight w equals 0.5 gives 1.0; plus bias 0.2 gives z equals 1.2; ReLU passes 1.2 straight through; compared against target 2.0, the squared loss L is 0.64. Now reverse direction! Orange arrows carry gradients right to left. The loss says dL/dy is minus 1.6. ReLU’s local slope at 1.2 is 1.0, so minus 1.6 passes right through. The multiply node multiplies by x equals 2.0, delivering dL/dw equals minus 3.2 in one clean sweep!',
        visual: {
          type: 'svg',
          markup: `<svg viewBox="0 0 640 220" role="img" aria-label="Autograd computation graph with forward and backward arrows">
            <rect x="8" y="8" width="624" height="204" rx="14" fill="#0a0f15" stroke="#334155"/>
            <text x="24" y="30" fill="#38bdf8" font-size="11.5" font-weight="700">➔ Forward pass (values)</text>
            <text x="410" y="30" fill="#fb7185" font-size="11.5" font-weight="700">← Backward pass (∂L/∂node)</text>

            <!-- Nodes -->
            <g transform="translate(22,68)">
              <rect width="74" height="44" rx="9" fill="#182430" stroke="#38bdf8"/>
              <text x="37" y="18" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">w = 0.5</text>
              <text x="37" y="34" text-anchor="middle" fill="#fb7185" font-size="10.5">∇w = -3.2</text>
            </g>
            <g transform="translate(22,126)">
              <rect width="74" height="36" rx="9" fill="#182430" stroke="#64748b"/>
              <text x="37" y="22" text-anchor="middle" fill="#cbd5e1" font-size="12">x = 2.0</text>
            </g>
            <g transform="translate(148,88)">
              <rect width="84" height="52" rx="10" fill="#182430" stroke="#a78bfa" stroke-width="1.5"/>
              <text x="42" y="20" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">× then +b</text>
              <text x="42" y="34" text-anchor="middle" fill="#38bdf8" font-size="10.5">z = 1.2</text>
              <text x="42" y="46" text-anchor="middle" fill="#fb7185" font-size="10">∇z = -1.6</text>
            </g>
            <g transform="translate(284,88)">
              <rect width="84" height="52" rx="10" fill="#182430" stroke="#4ade80" stroke-width="1.5"/>
              <text x="42" y="20" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">ReLU</text>
              <text x="42" y="34" text-anchor="middle" fill="#38bdf8" font-size="10.5">y = 1.2</text>
              <text x="42" y="46" text-anchor="middle" fill="#fb7185" font-size="10">∇y = -1.6</text>
            </g>
            <g transform="translate(422,88)">
              <rect width="92" height="52" rx="10" fill="#182430" stroke="#fbbf24" stroke-width="1.5"/>
              <text x="46" y="20" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">(y − 2.0)²</text>
              <text x="46" y="34" text-anchor="middle" fill="#fbbf24" font-size="10.5">L = 0.64</text>
              <text x="46" y="46" text-anchor="middle" fill="#fb7185" font-size="10">∇L = 1.0</text>
            </g>
            <g transform="translate(546,94)">
              <circle cx="34" cy="20" r="22" fill="#fbbf24" fill-opacity="0.16" stroke="#fbbf24" class="v-pulse"/>
              <text x="34" y="24" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Loss</text>
            </g>

            <!-- Forward arrows (top) -->
            <path d="M 96 90 L 146 102" stroke="#38bdf8" stroke-width="2" class="v-dash"/>
            <path d="M 96 142 L 146 124" stroke="#38bdf8" stroke-width="2" class="v-dash"/>
            <path d="M 232 104 L 282 104" stroke="#38bdf8" stroke-width="2.2" class="v-dash"/>
            <path d="M 368 104 L 420 104" stroke="#38bdf8" stroke-width="2.2" class="v-dash"/>
            <path d="M 514 114 L 556 114" stroke="#fbbf24" stroke-width="2.2" class="v-dash"/>

            <!-- Backward arrows (bottom) -->
            <path d="M 420 128 L 370 128" stroke="#fb7185" stroke-width="2.2" class="v-dash"/>
            <path d="M 282 128 L 234 128" stroke="#fb7185" stroke-width="2.2" class="v-dash"/>
            <path d="M 146 114 L 98 102" stroke="#fb7185" stroke-width="2.2" class="v-dash"/>
            <text x="395" y="168" text-anchor="middle" fill="#fb7185" font-size="10.5">2(y−2) = −1.6</text>
            <text x="258" y="168" text-anchor="middle" fill="#fb7185" font-size="10.5">× 1 (z &gt; 0)</text>
            <text x="122" y="192" text-anchor="middle" fill="#fb7185" font-size="10.5">× x(2.0) = −3.2</text>
          </svg>`
        }
      },
      {
        title: 'The chain rule: multiplying local slopes in one sweep',
        caption: 'Each node only needs its own tiny local derivative; multiplying upstream gradient × local slope computes global credit.',
        narration: 'Why does autograd work even on a 70-billion-parameter model? Because of the chain rule. Every node in the graph only needs to know two things: the upstream gradient arriving from its right, and its own local slope. Multiply them together and pass the result to the left. For our weight w, the total derivative dL/dw is simply dL/dy times dy/dz times dz/dw. Plug in our exact numbers: minus 1.6 from the loss, times 1.0 from ReLU, times 2.0 from the multiplication by x, equals minus 3.2. No node ever needs to see the whole network — only its immediate neighbors.',
        formula: '\\frac{\\partial L}{\\partial w} = \\frac{\\partial L}{\\partial y} \\cdot \\frac{\\partial y}{\\partial z} \\cdot \\frac{\\partial z}{\\partial w}',
        formulaNote: '∂L/∂y = 2(1.2−2.0) = −1.6 · ∂y/∂z = 1.0 (since z=1.2 > 0) · ∂z/∂w = x = 2.0 → Product: (−1.6)(1.0)(2.0) = −3.2.',
        visual: {
          type: 'flow',
          nodes: [
            { icon: '🎯', label: '∂L/∂y', sub: '−1.60', color: '#fbbf24' },
            { icon: '⚡', label: '× ∂y/∂z', sub: 'ReLU slope = 1.0', color: '#4ade80' },
            { icon: '✖', label: '× ∂z/∂w', sub: 'input x = 2.0', color: '#a78bfa' },
            { icon: '✓', label: '∂L/∂w', sub: '−3.20 credit!', color: '#fb7185' }
          ],
          packet: 'Local rule everywhere: grad_in = grad_out × local_derivative'
        }
      },
      {
        title: 'Why reverse-mode beats naive perturbation by a millionfold',
        caption: 'One scalar loss + millions of weights means reverse-mode computes every gradient in a single backward pass.',
        narration: 'Pause and appreciate how outrageous this speedup is. Imagine estimating gradients the naive way: wiggle one weight by 0.0001, run a full forward pass, measure the change in loss, and repeat for every weight. For a tiny one-million-parameter model, that takes one million forward passes per training step! Because a neural network maps millions of weights down to just one scalar loss, walking backward from that single loss computes all one million gradients simultaneously in roughly the cost of two forward passes. Without reverse-mode autograd, modern deep learning would be physically impossible.',
        visual: {
          type: 'bars',
          title: 'Forward-equivalent passes needed to get ALL gradients (1M weights)',
          max: 100,
          items: [
            { label: 'Naive wiggle (1M weights)', value: 100, color: '#fb7185', note: '1,000,000 passes' },
            { label: 'Forward-mode AD', value: 100, color: '#fbbf24', note: '1,000,000 passes' },
            { label: 'Reverse-mode Autograd', value: 4, color: '#4ade80', note: '~2 passes total!' }
          ]
        }
      },
      {
        title: 'Production reality: activation memory is the real training bill',
        caption: 'Autograd must stash forward activations in RAM so the backward pass can multiply by them — making training 3–4× heavier than inference.',
        narration: 'Here is the production catch every ML engineer hits on day one. To compute dz/dw equals x during the backward pass, autograd had to keep x — and every intermediate layer activation — alive in memory during the forward pass! That is why training a model takes three to four times more memory than running inference: you store weights, gradients, optimizer momentum states, and the activation cache. On NoteEchoes or Apple Silicon MLX, this is why we use LoRA adapters and gradient checkpointing — trading a little recomputation to fit fine-tuning into 16 gigabytes of unified memory. Watch out for one classic bug: accidentally detaching a tensor or converting to NumPy inside forward() silently severs the graph and leaves your gradients frozen at zero.',
        visual: {
          type: 'memory',
          title: 'Training Memory Budget (Why Backprop Needs RAM)',
          usedLabel: '4× model footprint',
          totalLabel: 'Unified / GPU RAM',
          blocks: [
            { label: 'Weights θ', size: '1×', color: '#38bdf8', tag: 'Model params' },
            { label: 'Gradients ∇θ', size: '1×', color: '#fb7185', tag: 'Same shape as θ' },
            { label: 'Adam States', size: '2×', color: '#fbbf24', tag: 'm & v moments' },
            { label: 'Saved Activations', size: 'Grows w/ B×T', color: '#a78bfa', tag: 'Needed for backward()' }
          ],
          arrows: ['LoRA freezes base weights', 'Checkpointing recomputes activations']
        }
      }
    ]
  },

  /* ==================== CHAPTER 09 ==================== */
  {
    id: '09',
    orbitLesson: '09',
    part: 'Build the language model',
    badge: 'Chapter 09',
    accent: '#38bdf8',
    duration: '~4 min',
    title: 'Attention: let one word consult the others',
    summary: 'Why static word embeddings fail on ambiguous words, Q/K/V soft dictionary lookup, √d_k scaling, and causal masking.',
    scenes: [
      {
        title: 'Why a fixed word vector breaks on "bank" and "it"',
        caption: 'An embedding table gives every token one static vector — it cannot tell a river bank from a money bank.',
        narration: 'Look at the word "bank" in "the river bank flooded" versus "the bank approved the loan." Or look at the pronoun "it" in almost any sentence. In a plain embedding table, the token "bank" always looks up the exact same static list of numbers, no matter what words surround it. That frozen vector has no idea whether we are talking about muddy water or a mortgage! To understand meaning in context, a token needs a mechanism to look back at the other tokens in the sentence, ask "who is relevant to me right now?", and pull their meaning into its own vector.',
        visual: {
          type: 'tokens',
          input: 'The river bank flooded after it rained',
          highlight: [2, 5],
          items: [
            { text: 'The', id: 464, vec: [0.2, -0.1, 0.3, 0.1] },
            { text: 'river', id: 7850, vec: [0.9, 0.7, -0.2, 0.6] },
            { text: 'bank', id: 3331, vec: [0.4, -0.5, 0.5, -0.4] },
            { text: 'flooded', id: 21409, vec: [0.8, 0.6, 0.1, 0.5] },
            { text: 'after', id: 706, vec: [-0.2, 0.3, 0.4, -0.1] },
            { text: 'it', id: 340, vec: [0.1, 0.1, -0.1, 0.2] },
            { text: 'rained', id: 29110, vec: [0.7, 0.8, -0.3, 0.4] }
          ]
        }
      },
      {
        title: 'Query, Key, and Value: a soft dictionary lookup',
        caption: 'Every token projects into three roles: a Query (what I seek), a Key (what I advertise), and a Value (what I share).',
        narration: 'Self-attention solves context with a brilliantly simple idea: a soft, differentiable dictionary lookup. Each token takes its vector and multiplies it by three learned matrices to create a Query, a Key, and a Value. Think of a library search. The current token holds up its Query — "I am a pronoun looking for a singular noun." Every past token holds up its Key — "I am a singular noun: trophy!" We take the dot product between the Query and every Key to measure alignment, turn those scores into percentages with Softmax, and compute a weighted blend of their Value vectors. Instead of picking one hard entry, attention smoothly mixes the exact information it needs.',
        visual: {
          type: 'svg',
          markup: `<svg viewBox="0 0 640 220" role="img" aria-label="Query Key Value soft dictionary lookup">
            <rect x="10" y="10" width="620" height="200" rx="14" fill="#0a0f15" stroke="#334155"/>
            <g transform="translate(26,72)">
              <rect width="108" height="72" rx="10" fill="#0ea5e9" fill-opacity="0.2" stroke="#38bdf8" stroke-width="1.8"/>
              <text x="54" y="26" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="700">Query (Q)</text>
              <text x="54" y="46" text-anchor="middle" fill="#f8fafc" font-size="11">"it" asks:</text>
              <text x="54" y="62" text-anchor="middle" fill="#94a3b8" font-size="10">who am I?</text>
            </g>

            <g transform="translate(186,28)">
              <rect width="112" height="44" rx="9" fill="#182430" stroke="#4ade80"/>
              <text x="56" y="19" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="700">Key: trophy</text>
              <text x="56" y="35" text-anchor="middle" fill="#cbd5e1" font-size="10">Q·K = 4.2 → 61%</text>
            </g>
            <g transform="translate(186,88)">
              <rect width="112" height="44" rx="9" fill="#182430" stroke="#fbbf24"/>
              <text x="56" y="19" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">Key: bag</text>
              <text x="56" y="35" text-anchor="middle" fill="#cbd5e1" font-size="10">Q·K = 3.1 → 21%</text>
            </g>
            <g transform="translate(186,148)">
              <rect width="112" height="44" rx="9" fill="#182430" stroke="#64748b"/>
              <text x="56" y="19" text-anchor="middle" fill="#94a3b8" font-size="11.5" font-weight="700">Key: other</text>
              <text x="56" y="35" text-anchor="middle" fill="#94a3b8" font-size="10">Q·K = 0.8 → 18%</text>
            </g>

            <path d="M 134 100 L 184 50" stroke="#4ade80" stroke-width="2.5" class="v-dash"/>
            <path d="M 134 108 L 184 110" stroke="#fbbf24" stroke-width="2" class="v-dash"/>
            <path d="M 134 116 L 184 170" stroke="#64748b" stroke-width="1.5" class="v-dash"/>

            <g transform="translate(346,74)">
              <rect width="104" height="68" rx="10" fill="#182430" stroke="#a78bfa" stroke-width="1.6"/>
              <text x="52" y="25" text-anchor="middle" fill="#a78bfa" font-size="12" font-weight="700">Softmax</text>
              <text x="52" y="43" text-anchor="middle" fill="#cbd5e1" font-size="10.5">× Values (V)</text>
              <text x="52" y="59" text-anchor="middle" fill="#94a3b8" font-size="10">weighted sum</text>
            </g>
            <path d="M 298 50 L 344 96" stroke="#4ade80" stroke-width="2.5" class="v-dash"/>
            <path d="M 298 110 L 344 108" stroke="#fbbf24" stroke-width="2" class="v-dash"/>
            <path d="M 298 170 L 344 122" stroke="#64748b" stroke-width="1.4"/>

            <g transform="translate(492,68)">
              <rect width="120" height="80" rx="11" fill="#4ade80" fill-opacity="0.16" stroke="#4ade80" stroke-width="1.8" class="v-pulse"/>
              <text x="60" y="28" text-anchor="middle" fill="#4ade80" font-size="12.5" font-weight="700">New "it"</text>
              <text x="60" y="48" text-anchor="middle" fill="#f8fafc" font-size="11">61% V(trophy)</text>
              <text x="60" y="65" text-anchor="middle" fill="#cbd5e1" font-size="10.5">+ 21% V(bag)</text>
            </g>
            <path d="M 450 108 L 490 108" stroke="#4ade80" stroke-width="2.6" class="v-dash"/>
          </svg>`
        }
      },
      {
        title: 'Tracing live attention arcs with a causal mask',
        caption: 'Token "it" pours 61% of its attention into "trophy", 21% into "bag", and zero into future masked tokens.',
        narration: 'Watch those attention weights come alive on a real sentence: "The trophy fit the bag because it was small." Right now, our Query is the word "it". Notice the bright thick arc stretching backward to "trophy" with 61 percent weight, and a secondary arc to "bag" with 21 percent weight. That means the updated vector for "it" is now mostly infused with the properties of "trophy". And look to the right of "it": the words "was" and "small" are dashed and marked masked. In a causal language model, a token is strictly forbidden from peeking at the future, because during generation those future words do not exist yet.',
        visual: {
          type: 'attention',
          tokens: ['The', 'trophy', 'fit', 'the', 'bag', 'because', 'it', 'was', 'small'],
          queryIndex: 6,
          weights: [0.02, 0.61, 0.05, 0.02, 0.21, 0.04, 0.05, 0, 0],
          causal: true
        }
      },
      {
        title: 'Scaled dot-product attention and why we divide by √d_k',
        caption: 'Dividing dot products by √d_k keeps scores in a healthy range so Softmax does not saturate and kill gradients.',
        narration: 'Now the famous attention formula makes total physical sense. We multiply the Query matrix Q by the transpose of the Key matrix K to get every pairwise similarity score in one matrix multiply. Next — and this is crucial — we divide by the square root of d_k, the head dimension. Why? If Q and K have 64 random unit-variance dimensions, their dot product has variance 64, so raw scores easily shoot up to 20 or 30. Feed 24 into Softmax and it snaps to 99.9999 percent on one token and zero everywhere else, flattening gradients to zero! Dividing by square root of 64 — which is 8 — brings 24 right back down to a healthy 3.0. Then we add the causal mask M, apply Softmax, and multiply by V.',
        formula: '\\text{Attention}(Q,K,V) = \\text{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}} + M\\right)V',
        formulaNote: 'Q, K, V: query/key/value matrices · d_k: head dim (e.g. 64 → √d_k = 8) · M: 0 for past, −∞ for future. Raw dot 24 ÷ 8 = 3.0 keeps Softmax gradients alive.',
        visual: {
          type: 'matrix',
          left: {
            label: 'Q',
            shape: '3×2',
            rows: [['1.0', '0.5'], ['0.2', '0.9'], ['0.8', '0.7']]
          },
          op: '×',
          right: {
            label: 'Kᵀ / √d_k',
            shape: '2×3',
            rows: [['0.7', '0.1', '0.6'], ['0.4', '0.8', '0.5']]
          },
          result: {
            label: 'Scores',
            shape: '3×3',
            rows: [['0.90', '−∞', '−∞'], ['0.50', '0.74', '−∞'], ['0.84', '0.64', '0.83']]
          }
        }
      },
      {
        title: 'Causal mask triangles & parallel multi-head specialists',
        caption: 'Setting upper-triangle scores to −∞ blocks future leakage, while multiple heads track syntax, pronouns, and meaning simultaneously.',
        narration: 'Two design choices make attention truly powerful. First, look at the causal mask matrix on the left: before Softmax, we add negative infinity to every cell above the diagonal. Since e to the minus infinity is exactly zero, future tokens get literally zero weight, while allowing the GPU to train on every prefix in the sentence in parallel. Second, one attention head can only focus on one kind of relationship at a time. So we split the embedding into 8, 16, or 32 parallel heads! Head one tracks pronoun references, head two links verbs to subjects, and head three copies exact names — all in the same forward pass.',
        visual: {
          type: 'svg',
          markup: `<svg viewBox="0 0 640 220" role="img" aria-label="Causal mask matrix and multi-head specialization">
            <rect x="14" y="14" width="286" height="192" rx="14" fill="#0a0f15" stroke="#38bdf8" stroke-opacity="0.5"/>
            <text x="32" y="38" fill="#38bdf8" font-size="12.5" font-weight="700">Causal Mask M (Upper = −∞)</text>
            <g transform="translate(54,54)" font-family="ui-monospace,monospace" font-size="11">
              <rect x="0" y="0" width="44" height="30" rx="5" fill="#182430" stroke="#4ade80"/><text x="22" y="19" text-anchor="middle" fill="#4ade80">1.0</text>
              <rect x="50" y="0" width="44" height="30" rx="5" fill="#1e293b" stroke="#475569" stroke-dasharray="3 2"/><text x="72" y="19" text-anchor="middle" fill="#64748b">0</text>
              <rect x="100" y="0" width="44" height="30" rx="5" fill="#1e293b" stroke="#475569" stroke-dasharray="3 2"/><text x="122" y="19" text-anchor="middle" fill="#64748b">0</text>
              <rect x="150" y="0" width="44" height="30" rx="5" fill="#1e293b" stroke="#475569" stroke-dasharray="3 2"/><text x="172" y="19" text-anchor="middle" fill="#64748b">0</text>

              <rect x="0" y="36" width="44" height="30" rx="5" fill="#182430" stroke="#38bdf8"/><text x="22" y="55" text-anchor="middle" fill="#cbd5e1">.42</text>
              <rect x="50" y="36" width="44" height="30" rx="5" fill="#182430" stroke="#4ade80"/><text x="72" y="55" text-anchor="middle" fill="#4ade80">.58</text>
              <rect x="100" y="36" width="44" height="30" rx="5" fill="#1e293b" stroke="#475569" stroke-dasharray="3 2"/><text x="122" y="55" text-anchor="middle" fill="#64748b">0</text>
              <rect x="150" y="36" width="44" height="30" rx="5" fill="#1e293b" stroke="#475569" stroke-dasharray="3 2"/><text x="172" y="55" text-anchor="middle" fill="#64748b">0</text>

              <rect x="0" y="72" width="44" height="30" rx="5" fill="#182430" stroke="#38bdf8"/><text x="22" y="91" text-anchor="middle" fill="#cbd5e1">.15</text>
              <rect x="50" y="72" width="44" height="30" rx="5" fill="#182430" stroke="#38bdf8"/><text x="72" y="91" text-anchor="middle" fill="#cbd5e1">.61</text>
              <rect x="100" y="72" width="44" height="30" rx="5" fill="#182430" stroke="#4ade80"/><text x="122" y="91" text-anchor="middle" fill="#4ade80">.24</text>
              <rect x="150" y="72" width="44" height="30" rx="5" fill="#1e293b" stroke="#475569" stroke-dasharray="3 2"/><text x="172" y="91" text-anchor="middle" fill="#64748b">0</text>
            </g>
            <text x="157" y="192" text-anchor="middle" fill="#94a3b8" font-size="11">Each row only sees itself &amp; the past</text>

            <rect x="320" y="14" width="306" height="192" rx="14" fill="#0a0f15" stroke="#a78bfa" stroke-opacity="0.55"/>
            <text x="338" y="38" fill="#a78bfa" font-size="12.5" font-weight="700">Multi-Head Parallel Specialists</text>
            <g transform="translate(338,54)">
              <rect width="270" height="36" rx="9" fill="#182430" stroke="#38bdf8"/>
              <text x="14" y="22" fill="#38bdf8" font-size="12" font-weight="700">Head 1</text>
              <text x="76" y="22" fill="#f8fafc" font-size="11.5">Pronoun coreference ("it" → "trophy")</text>
            </g>
            <g transform="translate(338,100)">
              <rect width="270" height="36" rx="9" fill="#182430" stroke="#4ade80"/>
              <text x="14" y="22" fill="#4ade80" font-size="12" font-weight="700">Head 2</text>
              <text x="76" y="22" fill="#f8fafc" font-size="11.5">Subject–verb agreement ("river" ↔ "flooded")</text>
            </g>
            <g transform="translate(338,146)">
              <rect width="270" height="36" rx="9" fill="#182430" stroke="#fbbf24"/>
              <text x="14" y="22" fill="#fbbf24" font-size="12" font-weight="700">Head 3</text>
              <text x="76" y="22" fill="#f8fafc" font-size="11.5">Exact token copying &amp; induction</text>
            </g>
          </svg>`
        }
      },
      {
        title: 'The O(T²) wall, FlashAttention, and "lost in the middle"',
        caption: 'Because every token scores every past token, attention scales quadratically — and noisy prompts dilute Softmax mass.',
        narration: 'Every superpower comes with a boundary. Because attention compares every token against every other token, a sequence of length T creates T-squared attention pairs. Double the context window and attention compute quadruples! That is why production engines like vLLM and Apple MLX rely on FlashAttention, which tiles Q, K, and V inside ultra-fast on-chip SRAM so that giant T-by-T matrix never hits slow main memory. And here is a subtle failure mode to test in your RAG apps: because Softmax weights must sum to 100 percent, stuffing thirty noisy chunks into a prompt dilutes attention across irrelevant text — causing the infamous "lost in the middle" drop in recall.',
        visual: {
          type: 'spotlight',
          icon: '⚡',
          headline: 'FlashAttention tames O(T²) memory, but Softmax still hates clutter',
          metrics: [
            { value: 'O(T²)', label: 'Pairwise score compute', color: '#fb7185' },
            { value: 'O(T)', label: 'FlashAttention HBM RAM', color: '#4ade80' },
            { value: '∑ = 100%', label: 'Softmax budget is zero-sum', color: '#fbbf24' }
          ],
          chips: ['Tile Q/K/V in SRAM', 'Test middle-of-prompt recall', 'Rerank RAG chunks before stuffing']
        }
      }
    ]
  },

  /* ==================== CHAPTER 10 ==================== */
  {
    id: '10',
    orbitLesson: '10',
    part: 'Build the language model',
    badge: 'Chapter 10',
    accent: '#fbbf24',
    duration: '~3.5 min',
    title: 'Assemble a tiny transformer and follow one token',
    summary: 'Follow a single token vector through LayerNorm, Multi-Head Attention, Residual Highways, and the Feed-Forward MLP.',
    scenes: [
      {
        title: 'Why 28 naked layers destroy their own signal',
        caption: 'Multiply a vector through 28 raw layers and activations either explode to infinity or vanish to zero.',
        narration: 'You now have the two big building blocks: Multi-Head Attention to mix information across tokens, and Feed-Forward MLPs to transform each token’s features. So let us stack 28 of them to build a real language model! Wait — if you just pipe the output of layer one directly into layer two, and layer two into layer three, disaster strikes fast. Every matrix multiply scales the numbers slightly up or down. Multiply 1.2 by itself 28 times and activations explode to 164; multiply 0.8 by itself 28 times and the gradient shrinks to 0.002 before it ever reaches layer one! Deep Transformers need two stabilizers to survive depth.',
        visual: {
          type: 'svg',
          markup: `<svg viewBox="0 0 640 220" role="img" aria-label="Vanishing vs residual highway gradients across 28 layers">
            <rect x="14" y="14" width="292" height="192" rx="14" fill="#0a0f15" stroke="#fb7185" stroke-opacity="0.5"/>
            <text x="32" y="40" fill="#fb7185" font-size="13" font-weight="700">Without Residuals (28 layers)</text>
            <path d="M 42 74 Q 140 162 280 168" fill="none" stroke="#fb7185" stroke-width="3" class="v-dash"/>
            <circle cx="42" cy="74" r="5" fill="#fbbf24"/><text x="54" y="78" fill="#cbd5e1" font-size="11">Layer 28 grad: 1.00</text>
            <circle cx="280" cy="168" r="5" fill="#fb7185"/><text x="158" y="160" fill="#fb7185" font-size="11">Layer 1 grad: 0.002</text>
            <text x="32" y="192" fill="#94a3b8" font-size="11">Early layers starve — training stalls or NaNs</text>

            <rect x="334" y="14" width="292" height="192" rx="14" fill="#0a0f15" stroke="#4ade80" stroke-opacity="0.55"/>
            <text x="352" y="40" fill="#4ade80" font-size="13" font-weight="700">With Residual Highway (+)</text>
            <line x1="362" y1="88" x2="600" y2="88" stroke="#4ade80" stroke-width="3.5" class="v-dash"/>
            <circle cx="362" cy="88" r="5" fill="#fbbf24"/><text x="372" y="74" fill="#cbd5e1" font-size="11">Layer 28 grad: 1.00</text>
            <circle cx="600" cy="88" r="6" fill="#4ade80" class="v-pulse"/><text x="486" y="112" fill="#4ade80" font-size="11">Layer 1 grad: ~1.00+</text>
            <text x="352" y="192" fill="#94a3b8" font-size="11">Identity shortcut keeps gradients alive all the way</text>
          </svg>`
        }
      },
      {
        title: 'The residual stream: a clean highway with side exits',
        caption: 'A Pre-Norm Transformer block never overwrites the token vector — it normalizes a copy, computes a delta, and adds it back.',
        narration: 'Here is the architectural breakthrough that made deep Transformers rock-solid: think of the token vector as a car cruising down a multi-lane highway called the residual stream. At every block, we do not destroy the car. Instead, we take a side exit, normalize the vector’s scale with LayerNorm or RMSNorm so the numbers stay well-behaved, run Multi-Head Attention to gather context from other tokens, and ADD that small update back onto the highway. Then we take a second side exit: normalize again, run a two-layer Feed-Forward MLP to think about the gathered facts, and ADD that update back onto the highway. Repeat this block 28 times.',
        visual: {
          type: 'layers',
          inputLabel: 'Token vector x_ℓ on the residual highway',
          outputLabel: 'Enriched token vector x_(ℓ+1)',
          stack: [
            { label: '➕ Residual Add #2', sub: 'u + Δ_mlp (write thoughts back to highway)', color: '#4ade80' },
            { label: '🧠 Feed-Forward MLP (SwiGLU)', sub: 'Expand 4×, bend, project back', color: '#a78bfa' },
            { label: '⚖ RMSNorm / LayerNorm', sub: 'Re-center & stabilize scale before MLP', color: '#64748b' },
            { label: '➕ Residual Add #1', sub: 'x_ℓ + Δ_attn (write context back to highway)', color: '#fbbf24' },
            { label: '🔎 Multi-Head Self-Attention', sub: 'Consult past tokens via Q, K, V', color: '#38bdf8' },
            { label: '⚖ RMSNorm / LayerNorm', sub: 'Stabilize vector scale before Attention', color: '#64748b' }
          ]
        }
      },
      {
        title: 'Follow one token vector climbing through a single block',
        caption: 'Watch token "Paris" keep its core identity on the highway while Attention adds "capital" context and MLP adds "France".',
        narration: 'Let us follow a single token vector — say the word "Paris" — as a toy four-number vector entering block twelve: 0.4, minus 0.2, 0.9, 0.1. Its main copy glides straight up the golden residual highway untouched. Meanwhile, a normalized copy takes the Attention detour, sees the earlier word "capital", and produces a small delta: plus 0.3 in slot one. The plus node merges them, updating slot one to 0.7. Next, a normalized copy takes the MLP detour, where the feed-forward weights recognize the pattern "capital + Paris" and output plus 0.8 in slot four — the "France" direction! Merge it back on the highway, and "Paris" leaves block twelve carrying both its original meaning and fresh contextual knowledge.',
        visual: {
          type: 'svg',
          markup: `<svg viewBox="0 0 640 220" role="img" aria-label="Single token vector climbing through one Transformer block">
            <rect x="8" y="8" width="624" height="204" rx="14" fill="#0a0f15" stroke="#334155"/>
            <!-- Residual Highway -->
            <line x1="56" y1="112" x2="588" y2="112" stroke="#fbbf24" stroke-width="4" class="v-dash"/>
            <text x="320" y="102" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">RESIDUAL HIGHWAY (identity path)</text>

            <!-- Input vector -->
            <g transform="translate(18,86)">
              <rect width="98" height="52" rx="9" fill="#182430" stroke="#fbbf24"/>
              <text x="49" y="19" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">"Paris" x₁₂</text>
              <text x="49" y="38" text-anchor="middle" fill="#f8fafc" font-size="10" font-family="ui-monospace,monospace">[.4, -.2, .9, .1]</text>
            </g>

            <!-- Attention detour (top) -->
            <path d="M 134 112 Q 152 44 186 44" fill="none" stroke="#38bdf8" stroke-width="2" class="v-dash"/>
            <g transform="translate(186,22)">
              <rect width="124" height="48" rx="9" fill="#182430" stroke="#38bdf8"/>
              <text x="62" y="19" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Norm → Attention</text>
              <text x="62" y="37" text-anchor="middle" fill="#cbd5e1" font-size="10">Δ=[+.3, 0, 0, 0]</text>
            </g>
            <path d="M 310 44 Q 332 44 336 96" fill="none" stroke="#38bdf8" stroke-width="2" class="v-dash"/>
            <circle cx="336" cy="112" r="14" fill="#182430" stroke="#fbbf24" stroke-width="2"/>
            <text x="336" y="117" text-anchor="middle" fill="#fbbf24" font-size="16" font-weight="700">+</text>

            <!-- MLP detour (bottom) -->
            <path d="M 358 112 Q 374 174 398 174" fill="none" stroke="#a78bfa" stroke-width="2" class="v-dash"/>
            <g transform="translate(398,150)">
              <rect width="118" height="48" rx="9" fill="#182430" stroke="#a78bfa"/>
              <text x="59" y="19" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">Norm → MLP</text>
              <text x="59" y="37" text-anchor="middle" fill="#cbd5e1" font-size="10">Δ=[0, 0, 0, +.8]</text>
            </g>
            <path d="M 516 174 Q 532 174 536 128" fill="none" stroke="#a78bfa" stroke-width="2" class="v-dash"/>
            <circle cx="536" cy="112" r="14" fill="#182430" stroke="#4ade80" stroke-width="2" class="v-pulse"/>
            <text x="536" y="117" text-anchor="middle" fill="#4ade80" font-size="16" font-weight="700">+</text>

            <!-- Output vector -->
            <g transform="translate(556,86)">
              <rect width="70" height="52" rx="9" fill="#4ade80" fill-opacity="0.16" stroke="#4ade80"/>
              <text x="35" y="19" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">x₁₃</text>
              <text x="35" y="38" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-family="ui-monospace,monospace">[.7,-.2,.9,.9]</text>
            </g>
          </svg>`
        }
      },
      {
        title: 'Why the "+ x" term keeps gradients alive across 28+ layers',
        caption: 'Differentiating y = x + F(x) produces 1 + F′(x) — guaranteeing an unobstructed gradient superhighway back to layer 1.',
        narration: 'Look at the math of a Pre-Norm Transformer block: x at layer l plus one equals x at layer l, plus the Attention update, plus the MLP update. Now take the derivative of that output with respect to the input x_l. The derivative of x_l with respect to itself is simply 1 — the identity matrix! So during backpropagation, even if a sublayer’s local slope F-prime is tiny, the gradient never multiplies to zero; it rides that plus-one identity superhighway straight from the final loss all the way back to the earliest token embeddings. That single addition sign is why we can train 32, 80, or 128 layers cleanly.',
        formula: 'x_{\\ell+1} = x_\\ell + \\text{MHA}(\\text{LN}(x_\\ell)) + \\text{MLP}(\\text{LN}(u_\\ell))',
        formulaNote: 'x_ℓ: residual stream entering layer ℓ · LN: RMSNorm/LayerNorm · u_ℓ = x_ℓ + MHA(LN(x_ℓ)). Gradient ∂x_(ℓ+1)/∂x_ℓ = I + ∂Δ/∂x_ℓ carries a direct identity term I.',
        visual: {
          type: 'flow',
          nodes: [
            { icon: '🛣', label: 'x_ℓ', sub: 'Residual stream', color: '#fbbf24' },
            { icon: '🔎', label: '+ MHA(LN)', sub: 'Cross-token mix', color: '#38bdf8' },
            { icon: '🧠', label: '+ MLP(LN)', sub: 'Per-token think', color: '#a78bfa' },
            { icon: '🚀', label: 'x_(ℓ+1)', sub: 'Clean grad = 1 + …', color: '#4ade80' }
          ],
          packet: 'Backward: ∂L/∂x_ℓ = ∂L/∂x_(ℓ+1) × (1 + sublayer slopes)'
        }
      },
      {
        title: 'Division of labor: Attention routes, MLP remembers',
        caption: 'Attention moves information sideways between tokens; the MLP processes each token independently and holds ~2/3 of the weights.',
        narration: 'A great mental model for a Transformer block is a team meeting followed by solo deep work. Multi-Head Attention is the meeting: tokens talk across positions to gather who did what to whom. The Feed-Forward MLP is solo deep work: every token goes into its own private room, expands its vector to roughly four times the width, applies a gated nonlinearity like SwiGLU, and compresses back down. In fact, about two-thirds of a Transformer’s parameters live inside these MLP layers! Research shows that MLPs act like giant associative memory banks storing world facts, while Attention routes the right context to trigger them.',
        visual: {
          type: 'compare',
          left: {
            title: 'Multi-Head Attention',
            badge: 'COMMUNICATE',
            color: '#38bdf8',
            points: [
              'Mixes vectors ACROSS token positions',
              'Dynamic weights depend on input content (Q·K)',
              'Holds ~1/3 of a Transformer block’s parameters',
              'Bottlenecked by sequence length T (KV cache)'
            ]
          },
          right: {
            title: 'Feed-Forward MLP (SwiGLU)',
            badge: 'COMPUTE & STORE',
            color: '#a78bfa',
            points: [
              'Runs INDEPENDENTLY on every token position',
              'Expands hidden dim ~3×–4× with nonlinear gate',
              'Holds ~2/3 of a Transformer block’s parameters',
              'Acts like learned key–value factual memory'
            ]
          }
        }
      },
      {
        title: 'Inside a real model: Qwen 2.5 & Llama 3 on Apple Silicon',
        caption: 'Production LLMs are literally 28 to 80 copies of this exact block, topped with one final RMSNorm and vocabulary projection.',
        narration: 'When you run a real 3-billion or 8-billion parameter model — like Qwen 2.5 inside NoteEchoes on Apple Silicon MLX, or Llama 3 on vLLM — there is no hidden alien architecture. It is literally 28 to 36 copies of the exact Pre-Norm block you just traced, using RMSNorm instead of LayerNorm for speed, SwiGLU for the MLP, and Grouped-Query Attention to shrink the KV cache. At the very top, one final linear head projects the last token’s residual vector into vocabulary logits. One failure mode to watch if you build or fine-tune blocks from scratch: putting LayerNorm after the residual add (Post-Norm) instead of before it (Pre-Norm) often triggers sudden NaN loss spikes unless you carefully warm up the learning rate.',
        visual: {
          type: 'spotlight',
          icon: '🧱',
          headline: 'One clean block × 28–36 layers = a modern production LLM',
          metrics: [
            { value: '36', label: 'Stacked blocks (Qwen2.5-3B)', color: '#fbbf24' },
            { value: '~67%', label: 'Weights inside MLP layers', color: '#a78bfa' },
            { value: 'Pre-Norm', label: 'RMSNorm before each sublayer', color: '#4ade80' }
          ],
          chips: ['RMSNorm + SwiGLU', 'Residual highway', 'Test for NaN spikes on Post-Norm']
        }
      }
    ]
  },

  /* ==================== CHAPTER 11 ==================== */
  {
    id: '11',
    orbitLesson: '11',
    part: 'Build the language model',
    badge: 'Chapter 11',
    accent: '#fb7185',
    duration: '~4 min',
    title: 'Position, context limits and the KV cache',
    summary: 'Why attention is order-blind without RoPE rotations, why naive decoding is O(T²), and how KV caching trades RAM for speed.',
    scenes: [
      {
        title: 'Self-attention is a bag of words without position',
        caption: 'Dot products only compare vector content — without position signals, "Dog bites man" and "Man bites dog" look identical.',
        narration: 'Here is a surprising blind spot in pure self-attention: it has zero sense of word order! Think about it. Attention computes dot products between Queries and Keys, and averages their Values. If you shuffle "Dog bites man" into "Man bites dog", the exact same tokens are present, so every dot product between "bites", "dog", and "man" stays completely unchanged! Without an explicit position signal, a Transformer cannot tell who bit whom, or whether a word appeared two tokens ago or two thousand tokens ago. We need a way to stamp position directly into Q and K.',
        visual: {
          type: 'compare',
          left: {
            title: '"Dog bites man"',
            badge: 'ORDER A',
            color: '#38bdf8',
            points: [
              'Tokens: {Dog, bites, man}',
              'Dot(Q_bites, K_Dog) = 2.4',
              'Dot(Q_bites, K_man) = 2.1',
              'Same unweighted set of neighbors!'
            ]
          },
          right: {
            title: '"Man bites dog"',
            badge: 'ORDER B',
            color: '#fb7185',
            points: [
              'Tokens: {Man, bites, dog}',
              'Dot(Q_bites, K_Dog) = 2.4',
              'Dot(Q_bites, K_man) = 2.1',
              'Zero position info → order-blind!'
            ]
          }
        }
      },
      {
        title: 'RoPE: rotating Q and K vectors like clock hands',
        caption: 'Rotary Position Embedding rotates each 2D slice of Q and K by angle m·θ so their dot product depends only on relative distance (m − n).',
        narration: 'Modern LLMs like Llama 3 and Qwen 2.5 solve word order with an elegant geometric trick called RoPE — Rotary Position Embedding. Instead of adding a clunky position number to the vector, RoPE splits every Query and Key into 2D pairs and rotates each pair like a clock hand! Token at position 1 rotates by one tick; position 2 rotates by two ticks; position 5 rotates by five ticks. Why is rotation genius? Because the dot product between two clock hands depends ONLY on the angle between them — position m minus position n! Whether "dog" and "bites" appear at positions 2 and 3 or positions 502 and 503, their relative angle is identical.',
        visual: {
          type: 'svg',
          markup: `<svg viewBox="0 0 640 220" role="img" aria-label="RoPE rotating Query and Key vectors like clock hands">
            <rect x="10" y="10" width="620" height="200" rx="14" fill="#0a0f15" stroke="#334155"/>
            <text x="32" y="36" fill="#fb7185" font-size="13" font-weight="700">RoPE: Rotate 2D (q, k) pairs by position angle m·θ</text>

            <!-- Clock 1: pos 1 -->
            <g transform="translate(115,124)">
              <circle r="52" fill="#182430" stroke="#475569" stroke-width="1.5"/>
              <line x1="0" y1="0" x2="42" y2="-18" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
              <circle cx="42" cy="-18" r="4" fill="#38bdf8"/>
              <text x="0" y="72" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Pos n = 1 (1θ)</text>
            </g>

            <!-- Clock 2: pos 3 -->
            <g transform="translate(300,124)">
              <circle r="52" fill="#182430" stroke="#475569" stroke-width="1.5"/>
              <line x1="0" y1="0" x2="10" y2="-45" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
              <circle cx="10" cy="-45" r="4" fill="#fbbf24"/>
              <text x="0" y="72" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Pos m = 3 (3θ)</text>
            </g>

            <!-- Relative angle clock -->
            <g transform="translate(505,124)">
              <circle r="54" fill="#182430" stroke="#fb7185" stroke-width="1.8"/>
              <line x1="0" y1="0" x2="44" y2="-18" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
              <line x1="0" y1="0" x2="10" y2="-46" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/>
              <path d="M 24 -10 A 26 26 0 0 0 6 -25" fill="none" stroke="#4ade80" stroke-width="2.8" class="v-pulse"/>
              <text x="34" y="-32" fill="#4ade80" font-size="11.5" font-weight="700">Δ = (m−n)θ</text>
              <text x="0" y="72" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="700">Dot depends only on m−n!</text>
            </g>

            <path d="M 176 124 L 238 124" stroke="#64748b" stroke-width="1.8" class="v-dash"/>
            <path d="M 362 124 L 440 124" stroke="#4ade80" stroke-width="2" class="v-dash"/>
          </svg>`
        }
      },
      {
        title: 'Why naive decoding is O(T²) — and how KV caching makes it linear',
        caption: 'Past tokens never change in causal attention; caching their K and V rows avoids recomputing the whole prompt every token.',
        narration: 'Now let us watch what happens when your model generates a 1,000-word reply one token at a time. Because of causal masking, token 1’s Key and Value vectors never change when token 500 arrives! If you decode naively without a cache, generating token 500 forces the model to re-run all 499 earlier tokens from scratch — doing 1 plus 2 plus 3 up to T work, which explodes quadratically. The fix is the KV cache: as each token is processed, we append its K and V rows into a growing table in RAM. On the next step, we run just ONE new token, grab its Q, and attend straight against the cached K and V table!',
        visual: {
          type: 'svg',
          markup: `<svg viewBox="0 0 640 220" role="img" aria-label="Naive O(T squared) decoding vs KV-cached linear decoding">
            <rect x="12" y="14" width="294" height="192" rx="14" fill="#0a0f15" stroke="#fb7185" stroke-opacity="0.5"/>
            <text x="28" y="38" fill="#fb7185" font-size="12.5" font-weight="700">Naive Decode: Recompute All O(T²)</text>
            <g transform="translate(28,54)">
              <rect x="0" y="0" width="44" height="22" rx="4" fill="#fb7185" fill-opacity="0.5"/>
              <rect x="0" y="28" width="92" height="22" rx="4" fill="#fb7185" fill-opacity="0.6"/>
              <rect x="0" y="56" width="144" height="22" rx="4" fill="#fb7185" fill-opacity="0.72"/>
              <rect x="0" y="84" width="200" height="22" rx="4" fill="#fb7185" fill-opacity="0.88"/>
              <text x="210" y="99" fill="#fb7185" font-size="11" font-weight="700">t=4</text>
            </g>
            <text x="28" y="190" fill="#94a3b8" font-size="11">Every new token redoes the entire history</text>

            <rect x="330" y="14" width="298" height="192" rx="14" fill="#0a0f15" stroke="#4ade80" stroke-opacity="0.55"/>
            <text x="346" y="38" fill="#4ade80" font-size="12.5" font-weight="700">KV Cache: Compute 1 New Token O(T)</text>
            <g transform="translate(346,56)">
              <rect x="0" y="0" width="166" height="44" rx="8" fill="#182430" stroke="#38bdf8"/>
              <text x="83" y="19" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Cached K, V (t = 1..3)</text>
              <text x="83" y="35" text-anchor="middle" fill="#94a3b8" font-size="10">Read from RAM — zero recompute</text>
              <rect x="176" y="0" width="88" height="44" rx="8" fill="#4ade80" fill-opacity="0.2" stroke="#4ade80" class="v-pulse"/>
              <text x="220" y="19" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="700">+ New t=4</text>
              <text x="220" y="35" text-anchor="middle" fill="#f8fafc" font-size="10">1 Q, K, V</text>
            </g>
            <path d="M 430 104 L 430 140 L 564 140 L 564 104" fill="none" stroke="#4ade80" stroke-width="2" class="v-dash"/>
            <text x="478" y="158" text-anchor="middle" fill="#cbd5e1" font-size="11">Append K₄, V₄ → attend Q₄ to [K₁..K₄]</text>
            <text x="346" y="190" fill="#94a3b8" font-size="11">Trades memory for huge generation speedup</text>
          </svg>`
        }
      },
      {
        title: 'The exact byte budget of a KV cache',
        caption: 'KV cache RAM grows linearly with layers, KV heads, head dimension, precision bytes, and active context length.',
        narration: 'Trading compute for RAM means we must know the exact memory bill. For every single token in your context, every layer stores two tensors — K and V — across H_kv key-value heads of dimension d_h, at b bytes per number. Plug in Llama-3 8B in 16-bit precision: 2 tensors, times 32 layers, times 8 Grouped-Query KV heads, times 128 dimensions, times 2 bytes equals 131,072 bytes — exactly 128 kilobytes per token! For a 28-layer model like our NoteEchoes 7B profile, that is 112 kilobytes per token. Multiply by a 16,000-token meeting transcript, and the KV cache alone eats nearly 2 gigabytes of RAM.',
        formula: '\\text{KV Bytes} = 2 \\cdot L \\cdot H_{kv} \\cdot d_h \\cdot b \\cdot T',
        formulaNote: '2 (K & V) · L layers · H_kv KV heads · d_h head dim · b bytes (2 for FP16) · T tokens. Llama-3 8B: 2×32×8×128×2 = 128 KB/tok; NoteEchoes 28L: 112 KB/tok.',
        visual: {
          type: 'memory',
          title: 'KV Cache Size per Token (FP16 · Grouped-Query Attention)',
          usedLabel: 'Grows linearly with T',
          totalLabel: 'Per active conversation',
          blocks: [
            { label: '2 × (K & V)', size: '2 tensors', color: '#fb7185', tag: 'Both stored' },
            { label: 'Layers L', size: '28–32', color: '#38bdf8', tag: 'Every block caches' },
            { label: 'GQA Heads', size: '8 KV heads', color: '#4ade80', tag: '4× smaller than MHA' },
            { label: 'Head Dim × FP16', size: '128 × 2 B', color: '#fbbf24', tag: '112–128 KB / tok' }
          ],
          arrows: ['NoteEchoes: 112 KB/tok', 'LLaMA-3 8B: 128 KB/tok', 'Legacy MHA 7B: 512 KB/tok']
        }
      },
      {
        title: 'Drag context length and watch the KV cache eat RAM',
        caption: 'Slide the token count from 512 to 32,768 to compare NoteEchoes GQA, LLaMA-3 8B GQA, and legacy Multi-Head Attention.',
        narration: 'Try turning the context-length knob yourself right now. At 4,096 tokens, NoteEchoes uses about 448 megabytes of KV cache and LLaMA-3 8B uses 512 megabytes — totally comfortable on a laptop. Now drag the slider all the way up to 32,768 tokens. Suddenly NoteEchoes needs 3.5 gigabytes and LLaMA-3 needs 4 gigabytes JUST for the KV cache of one conversation, on top of the model weights! And look at the bottom bar: an older Multi-Head Attention 7B model without Grouped-Query Attention explodes to 16 gigabytes at 32K tokens — crashing a 16-gigabyte MacBook immediately.',
        visual: {
          type: 'bars',
          title: 'Live KV Cache Footprint vs Context Length (FP16)',
          items: [
            { label: 'NoteEchoes (112 KB/tok)', value: 448, kbPerTok: 112, color: '#4ade80', note: '448 MB' },
            { label: 'LLaMA-3 8B GQA (128 KB/tok)', value: 512, kbPerTok: 128, color: '#38bdf8', note: '512 MB' },
            { label: 'Legacy MHA 7B (512 KB/tok)', value: 2048, kbPerTok: 512, color: '#fb7185', note: '2.00 GB' }
          ],
          interactive: {
            label: 'Context length (tokens)',
            min: 512,
            max: 32768,
            step: 512,
            value: 4096,
            suffix: ' tok',
            mode: 'kv_tokens'
          }
        }
      },
      {
        title: 'Production systems: PagedAttention, KV quantization, and RoPE cliffs',
        caption: 'Long context is a memory-management problem: vLLM pages KV blocks like virtual memory, while on-device MLX quantizes KV to 8-bit.',
        narration: 'In production, managing the KV cache is what separates a toy demo from a reliable AI system. On cloud servers with dozens of concurrent users, vLLM uses PagedAttention — chopping the KV cache into tiny non-contiguous memory pages just like an operating system, eliminating wasted VRAM fragmentation. On-device in NoteEchoes on Apple Silicon, we cap context budgets and can quantize the KV cache to 8-bit or 4-bit to halve RAM pressure. And always test one sharp failure mode: pushing a model past its trained RoPE context limit causes rotation angles it never saw in training, triggering sudden gibberish or repetition loops.',
        visual: {
          type: 'spotlight',
          icon: '🧭',
          headline: 'Context limits are set by BOTH RoPE angles and KV cache RAM',
          metrics: [
            { value: '4×', label: 'RAM saved by GQA vs MHA', color: '#4ade80' },
            { value: '2×', label: 'Extra savings via 8-bit KV', color: '#38bdf8' },
            { value: 'Paged', label: 'vLLM stops KV fragmentation', color: '#fbbf24' }
          ],
          chips: ['Budget RAM = Weights + KV + OS', 'Test near max RoPE window', 'Quantize KV on 16GB Macs']
        }
      }
    ]
  },

  /* ==================== CHAPTER 12 ==================== */
  {
    id: '12',
    orbitLesson: '12',
    part: 'Build the language model',
    badge: 'Chapter 12',
    accent: '#38bdf8',
    duration: '~4 min',
    title: 'Choose output tokens and understand inference optimizations',
    summary: 'Greedy vs Top-k vs Top-p sampling, Prefill (compute-bound) vs Decode (bandwidth-bound), and the Bandwidth / Model Size speed law.',
    scenes: [
      {
        title: 'Why always picking the #1 word creates robotic loops',
        caption: 'Greedy decoding is deterministic but repetitive; raw high-temperature sampling samples garbage from the long tail.',
        narration: 'Your Transformer just finished all 32 layers and handed you 128,000 probabilities — one for every token in the vocabulary. How should you pick the next word? The obvious strategy is greedy decoding: always pick the single highest-probability token. It works great for math or JSON keys, but for open writing it often gets trapped in dull, repetitive loops like "I think that I think that I think." On the other hand, if you sample blindly from the entire vocabulary at high temperature, the combined 100,000 tiny 0.001-percent tail tokens add up, and the model randomly blurts out "banana" in the middle of a server error report.',
        visual: {
          type: 'compare',
          left: {
            title: 'Greedy Decoding (T = 0)',
            badge: 'TOO RIGID',
            color: '#fbbf24',
            points: [
              'Always picks argmax probability token',
              '100% deterministic — great for code/SQL',
              'Prone to bland phrasing & repetition loops',
              'Misses higher-scoring multi-word paths'
            ]
          },
          right: {
            title: 'Unfiltered High-T Sampling',
            badge: 'TOO WILD',
            color: '#fb7185',
            points: [
              'Flattens logits across all 128K tokens',
              'Long tail of nonsense tokens steals mass',
              'Randomly breaks grammar & JSON schemas',
              'Needs Top-k or Top-p truncation to stay sane'
            ]
          }
        }
      },
      {
        title: 'Trimming the nonsense tail: Top-k vs Top-p (Nucleus)',
        caption: 'Top-k keeps a fixed count of candidates; Top-p dynamically keeps the smallest set whose probabilities sum to p (e.g. 90%).',
        narration: 'To get natural, creative language without random gibberish, we chop off the nonsense tail before sampling. Top-k is the simplest rule: sort tokens by probability, keep only the top k — say the top 4 — and throw the rest away. But notice a weakness: when the model is 99 percent sure the next word after "San" is "Francisco", Top-k still keeps 3 bad options! Top-p — called nucleus sampling — fixes this dynamically. You keep adding top tokens only until their cumulative probability reaches p, say 90 percent. When the model is confident, the nucleus shrinks to 1 token; when many words fit, it widens automatically.',
        visual: {
          type: 'svg',
          markup: `<svg viewBox="0 0 640 220" role="img" aria-label="Top-k fixed cutoff vs Top-p dynamic nucleus cutoff">
            <rect x="10" y="10" width="620" height="200" rx="14" fill="#0a0f15" stroke="#334155"/>
            <text x="28" y="36" fill="#38bdf8" font-size="13" font-weight="700">Sorted Next-Token Probabilities ("The server crashed due to a ...")</text>

            <!-- Bars -->
            <g transform="translate(36,162)">
              <rect x="0" y="-102" width="64" height="102" rx="6" fill="#4ade80"/><text x="32" y="-108" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">48%</text><text x="32" y="18" text-anchor="middle" fill="#f8fafc" font-size="11">memory</text>
              <rect x="78" y="-62" width="64" height="62" rx="6" fill="#38bdf8"/><text x="110" y="-68" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">26%</text><text x="110" y="18" text-anchor="middle" fill="#f8fafc" font-size="11">network</text>
              <rect x="156" y="-40" width="64" height="40" rx="6" fill="#38bdf8" fill-opacity="0.85"/><text x="188" y="-46" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">16%</text><text x="188" y="18" text-anchor="middle" fill="#f8fafc" font-size="11">timeout</text>
              <rect x="234" y="-18" width="64" height="18" rx="6" fill="#fbbf24" fill-opacity="0.75"/><text x="266" y="-24" text-anchor="middle" fill="#fbbf24" font-size="11">6%</text><text x="266" y="18" text-anchor="middle" fill="#cbd5e1" font-size="11">disk</text>
              <rect x="312" y="-9" width="64" height="9" rx="4" fill="#475569"/><text x="344" y="-15" text-anchor="middle" fill="#94a3b8" font-size="10.5">2%</text><text x="344" y="18" text-anchor="middle" fill="#64748b" font-size="11">kernel</text>
              <rect x="390" y="-5" width="64" height="5" rx="3" fill="#475569"/><text x="422" y="-11" text-anchor="middle" fill="#94a3b8" font-size="10.5">1%</text><text x="422" y="18" text-anchor="middle" fill="#64748b" font-size="11">cable</text>
              <rect x="468" y="-3" width="64" height="3" rx="2" fill="#fb7185" fill-opacity="0.5"/><text x="500" y="-9" text-anchor="middle" fill="#fb7185" font-size="10">0.01%</text><text x="500" y="18" text-anchor="middle" fill="#64748b" font-size="11">banana</text>

              <!-- Top-p cutoff line at 90% (after 3rd bar: 48+26+16=90%) -->
              <line x1="227" y1="-116" x2="227" y2="28" stroke="#4ade80" stroke-width="2.2" stroke-dasharray="5 4"/>
              <text x="223" y="-100" text-anchor="end" fill="#4ade80" font-size="11" font-weight="700">Top-p = 0.90 (∑=90%) ◀</text>

              <!-- Top-k cutoff line at k=4 -->
              <line x1="305" y1="-116" x2="305" y2="28" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 3"/>
              <text x="311" y="-82" fill="#fbbf24" font-size="11" font-weight="700">▶ Top-k = 4</text>
            </g>
          </svg>`
        }
      },
      {
        title: 'Turn the Temperature knob on live next-token logits',
        caption: 'Dividing logits by T < 1 sharpens the peak toward greedy; T > 1 flattens the curve and boosts surprises.',
        narration: 'Now play with the Temperature slider on real next-token logits for "The server crashed because of a..." Before Softmax, we divide every raw logit by Temperature T. Drag T down toward 0.2: the gap between "memory" and "network" magnifies fivefold, so "memory" grabs over 95 percent of the probability — almost identical to greedy decoding. Now slide T up toward 1.8: the gaps shrink, the curve flattens out, and even low-scoring words like "disk" or "banana" suddenly steal serious probability mass. That is why factual assistants use low temperatures around 0.2, while brainstorming uses 0.7 to 0.9.',
        visual: {
          type: 'bars',
          title: 'Next-Token Probabilities vs Temperature T',
          items: [
            { label: 'memory (logit 4.2)', value: 52, logit: 4.2, color: '#4ade80' },
            { label: 'network (logit 3.5)', value: 26, logit: 3.5, color: '#38bdf8' },
            { label: 'timeout (logit 2.9)', value: 14, logit: 2.9, color: '#a78bfa' },
            { label: 'disk (logit 2.1)', value: 6, logit: 2.1, color: '#fbbf24' },
            { label: 'banana (logit 0.2)', value: 1, logit: 0.2, color: '#fb7185' }
          ],
          interactive: {
            label: 'Temperature (T)',
            min: 0.2,
            max: 2.0,
            step: 0.1,
            value: 1.0,
            suffix: '',
            mode: 'softmax_temp'
          }
        }
      },
      {
        title: 'Two hardware regimes: Prefill (compute) vs Decode (bandwidth)',
        caption: 'Prefill multiplies a full prompt matrix in parallel; Decode streams the ENTIRE model from RAM just to emit 1 token.',
        narration: 'Now zoom out to the silicon. Why does an LLM read a 2,000-word prompt in half a second, yet type its reply at 60 words per second? Because inference has two completely different physics regimes! During Prefill, all 2,000 prompt tokens fly through the layers together as a dense matrix-matrix multiply — keeping every GPU math core saturated, so Prefill is compute-bound. During Decode, we generate just ONE token at a time (a matrix-vector multiply). To produce that single token, the chip must haul EVERY weight of the model across the memory bus from RAM! So batch-size-1 decode speed is strictly capped by Memory Bandwidth divided by Active Model Size. On a 150 GB/s Mac running a 2 GB 4-bit 3B model, the physics ceiling is 150 divided by 2 — about 75 tokens per second.',
        formula: '\\text{tok/s}_{\\max} \\approx \\frac{\\text{Memory Bandwidth (GB/s)}}{\\text{Active Model Size (GB)}}',
        formulaNote: 'Batch-size-1 decode streams all active weights once per token. Example (Apple Silicon): 150 GB/s ÷ 2.0 GB (4-bit 3B) ≈ 75 tok/s.',
        visual: {
          type: 'svg',
          markup: `<svg viewBox="0 0 640 220" role="img" aria-label="Prefill compute-bound vs Decode memory-bandwidth-bound">
            <rect x="14" y="14" width="292" height="192" rx="14" fill="#0a0f15" stroke="#4ade80" stroke-opacity="0.55"/>
            <text x="32" y="40" fill="#4ade80" font-size="13" font-weight="700">1. Prefill (Compute-Bound)</text>
            <rect x="36" y="58" width="90" height="72" rx="8" fill="#182430" stroke="#38bdf8"/>
            <text x="81" y="90" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Prompt</text>
            <text x="81" y="108" text-anchor="middle" fill="#cbd5e1" font-size="10">T × d matrix</text>
            <text x="146" y="100" text-anchor="middle" fill="#fbbf24" font-size="16" font-weight="700">×</text>
            <rect x="166" y="58" width="114" height="72" rx="8" fill="#182430" stroke="#4ade80"/>
            <text x="223" y="90" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="700">Weights W</text>
            <text x="223" y="108" text-anchor="middle" fill="#cbd5e1" font-size="10">Reused T times!</text>
            <text x="32" y="160" fill="#f8fafc" font-size="11.5">High arithmetic intensity → GPU cores busy</text>
            <text x="32" y="182" fill="#94a3b8" font-size="11">Determines TTFT (Time to First Token)</text>

            <rect x="334" y="14" width="292" height="192" rx="14" fill="#0a0f15" stroke="#fb7185" stroke-opacity="0.55"/>
            <text x="352" y="40" fill="#fb7185" font-size="13" font-weight="700">2. Decode (Bandwidth-Bound)</text>
            <rect x="356" y="76" width="52" height="36" rx="7" fill="#182430" stroke="#fbbf24" class="v-pulse"/>
            <text x="382" y="98" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">1 tok</text>
            <text x="424" y="100" text-anchor="middle" fill="#fbbf24" font-size="16" font-weight="700">×</text>
            <rect x="444" y="58" width="156" height="72" rx="8" fill="#182430" stroke="#fb7185"/>
            <text x="522" y="88" text-anchor="middle" fill="#fb7185" font-size="11.5" font-weight="700">ALL Weights W</text>
            <text x="522" y="106" text-anchor="middle" fill="#cbd5e1" font-size="10">Streamed from RAM 1×/tok</text>
            <path d="M 444 138 L 600 138" stroke="#fb7185" stroke-width="2.5" class="v-dash"/>
            <text x="352" y="162" fill="#f8fafc" font-size="11.5">Math cores wait on RAM bus (GB/s)</text>
            <text x="352" y="182" fill="#94a3b8" font-size="11">Determines TPOT (tokens/sec streaming)</text>
          </svg>`
        }
      },
      {
        title: 'Shrink the bytes, multiply the speed: Quantization slider',
        caption: 'Because decode is bandwidth-bound, shrinking weights from 16-bit to 4-bit cuts RAM reads by 4× — directly boosting tok/s.',
        narration: 'That Bandwidth-over-Model-Size law immediately explains why 4-bit quantization is the king of local AI. Drag the bit-width slider from 16-bit down to 8-bit and then to 4-bit. A 3-billion-parameter model drops from 6 gigabytes to 1.5 gigabytes; an 8-billion model drops from 16 gigabytes to 4 gigabytes! You do not just save memory — because your chip now hauls four times fewer bytes across the memory bus per token, your decode speed jumps by nearly three to four times, with almost zero drop in quality.',
        visual: {
          type: 'bars',
          title: 'Model Weight Footprint by Bit Precision (Smaller = Faster Decode)',
          items: [
            { label: 'Qwen 2.5 3B (NoteEchoes)', value: 1.5, paramsB: 3, color: '#4ade80', note: '1.5 GB' },
            { label: 'LLaMA-3 8B', value: 4.0, paramsB: 8, color: '#38bdf8', note: '4.0 GB' },
            { label: 'Qwen 2.5 14B', value: 7.0, paramsB: 14, color: '#a78bfa', note: '7.0 GB' }
          ],
          interactive: {
            label: 'Weight precision (bits)',
            min: 4,
            max: 16,
            step: 4,
            value: 4,
            suffix: '-bit',
            mode: 'quant_gb'
          }
        }
      },
      {
        title: 'Production serving: continuous batching & speculative decoding',
        caption: 'Cloud servers batch users to reuse weight reads; local devices use 4-bit MLX and speculative drafts — and lock T=0 for JSON.',
        narration: 'Every major inference optimization attacks that exact memory-bandwidth wall. On cloud servers, vLLM uses continuous batching: by serving 32 users at once, each weight read from VRAM produces 32 tokens instead of 1, multiplying GPU throughput. On-device in NoteEchoes on Apple Silicon, where batch size is 1, we use 4-bit MLX quantization and speculative decoding — where a tiny draft model guesses 4 tokens ahead and the main model verifies all 4 in one parallel pass. One production failure mode to test immediately: leaving high temperature or top-p equals 1.0 enabled on structured JSON or tool-calling endpoints causes intermittent schema crashes in production.',
        visual: {
          type: 'timeline',
          steps: [
            { time: '0–180 ms', label: 'TTFT: Prefill prompt in parallel', status: 'ok', detail: 'Compute-bound matrix multiply builds initial KV cache' },
            { time: '180 ms+', label: 'TPOT: Stream tokens (BW / Size)', status: 'active', detail: '4-bit MLX on Apple Silicon or continuous batching on vLLM' },
            { time: 'Optional', label: 'Speculative draft + verify', status: 'gate', detail: 'Tiny model drafts 4 tokens; main model verifies in 1 pass' },
            { time: 'Guardrail', label: 'Low T / grammar mask for JSON', status: 'fail', detail: 'Test: high T on tool calls breaks strict JSON schemas' }
          ]
        }
      }
    ]
  }
]);
