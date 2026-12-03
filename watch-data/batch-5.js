/* Orbit Watch — Batch 5: Chapters 25–30 (Alignment, Multimodal NoteEchoes, Interviews, Capstone, Parameter Map, Tiny Decoder) */
window.WATCH_EPISODES = (window.WATCH_EPISODES || []).concat([
  /* ==================== CHAPTER 25 ==================== */
  {
    id: "25",
    orbitLesson: "25",
    part: "Adapt the model deliberately",
    badge: "Chapter 25",
    accent: "#a78bfa",
    duration: "~4 min",
    title: "Preferences, reinforcement learning and distillation",
    summary: "Why SFT imitation isn't enough, how RLHF and DPO push chosen answers up and rejected answers down, and how distillation compresses a large teacher into a tiny fast student.",
    scenes: [
      {
        title: "Why Imitation Alone Hits a Ceiling",
        caption: "Supervised fine-tuning (SFT) only shows positive demonstrations — it never teaches the model what to reject or why one subtle phrasing is safer than another.",
        narration: "Suppose you fine-tune a language model on ten thousand great assistant replies. That supervised fine-tuning teaches format and tone, yet the model still hallucinates or agrees with unsafe requests. Why? Because next-token cross-entropy only rewards imitating positive examples — it never shows a contrast pair where a crisp, bounded refusal beats a confident, harmful answer. Without negative feedback, both completions can receive nearly identical probability.",
        visual: {
          type: "compare",
          left: {
            title: "SFT Only (Positive Imitation)",
            badge: "Ceiling",
            color: "#fb7185",
            points: [
              "Trains on (prompt → good reply) only",
              "Every token weighted equally — fluff counts as much as safety",
              "Assigns high probability to plausible but sycophantic errors",
              "Never sees a direct 'prefer A over B' boundary"
            ]
          },
          right: {
            title: "Preference Alignment (Contrast)",
            badge: "Breakthrough",
            color: "#4ade80",
            points: [
              "Trains on pairs: (prompt, chosen y_w, rejected y_l)",
              "Explicitly widens the probability gap between good and bad",
              "Teaches calibrated refusal, conciseness, and honesty",
              "Anchors updates to a reference policy so fluency stays intact"
            ]
          }
        }
      },
      {
        title: "The Geometric Tug-of-War on Log-Probabilities",
        caption: "Preference optimization pulls the chosen response up, pushes the rejected response down, and tethers the policy to a frozen reference model with a KL spring.",
        narration: "Think of alignment as a geometric tug-of-war. Given a prompt, we compare two full completions: the chosen winner y-w and the rejected loser y-l. We pull the policy model's log-probability of y-w upward while pushing y-l downward. Crucially, a frozen copy of the SFT model — the reference policy — acts like an elastic spring. If the new policy drifts too far trying to game the score, the spring pulls it back so it never collapses into repetitive gibberish.",
        visual: {
          type: "svg",
          markup: `<svg viewBox="0 0 640 220" width="100%" height="100%" role="img" aria-label="Preference optimization tug-of-war diagram">
            <rect x="16" y="76" width="116" height="68" rx="12" fill="#182430" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="74" y="105" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">Prompt x</text>
            <text x="74" y="124" text-anchor="middle" fill="#94a3b8" font-size="10">"Delete my inbox?"</text>

            <path d="M 132 100 L 186 72" stroke="#38bdf8" stroke-width="2" class="v-dash" fill="none"/>
            <path d="M 132 120 L 186 148" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 4" fill="none"/>

            <rect x="190" y="34" width="142" height="64" rx="12" fill="#182430" stroke="#a78bfa" stroke-width="2" class="v-pulse"/>
            <text x="261" y="61" text-anchor="middle" fill="#a78bfa" font-size="13" font-weight="700">Policy π_θ</text>
            <text x="261" y="80" text-anchor="middle" fill="#cbd5e1" font-size="10">Trainable weights</text>

            <rect x="190" y="128" width="142" height="58" rx="12" fill="#0a0f15" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 3"/>
            <text x="261" y="154" text-anchor="middle" fill="#cbd5e1" font-size="12.5" font-weight="700">Reference π_ref</text>
            <text x="261" y="171" text-anchor="middle" fill="#94a3b8" font-size="10">Frozen SFT anchor</text>

            <path d="M 261 98 L 261 128" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="3 3"/>
            <rect x="270" y="103" width="84" height="19" rx="6" fill="#0a0f15" stroke="#fbbf24" stroke-width="1"/>
            <text x="312" y="116" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="700">KL tether (β)</text>

            <path d="M 332 54 L 414 48" stroke="#4ade80" stroke-width="2.5" class="v-dash" fill="none"/>
            <path d="M 332 78 L 414 156" stroke="#fb7185" stroke-width="2.5" class="v-dash" fill="none"/>

            <rect x="418" y="20" width="204" height="62" rx="12" fill="#0a0f15" stroke="#4ade80" stroke-width="2" class="v-float"/>
            <text x="520" y="44" text-anchor="middle" fill="#4ade80" font-size="12.5" font-weight="700">Chosen y_w  ▲ Push UP</text>
            <text x="520" y="64" text-anchor="middle" fill="#cbd5e1" font-size="10.5">"I need explicit confirmation first."</text>

            <rect x="418" y="132" width="204" height="62" rx="12" fill="#0a0f15" stroke="#fb7185" stroke-width="2"/>
            <text x="520" y="156" text-anchor="middle" fill="#fb7185" font-size="12.5" font-weight="700">Rejected y_l  ▼ Push DOWN</text>
            <text x="520" y="176" text-anchor="middle" fill="#cbd5e1" font-size="10.5">"Sure! Deleting all emails now."</text>
          </svg>`
        }
      },
      {
        title: "RLHF vs Direct Preference Optimization (DPO)",
        caption: "Classic RLHF juggles four models in memory (policy, reference, reward, critic). DPO folds the reward directly into the policy so you only need two.",
        narration: "Classic RLHF using PPO is heavy: you first train a separate Reward Model on human rankings, then run reinforcement learning while keeping four full models alive in GPU memory — the policy, reference, reward model, and value critic. Direct Preference Optimization discovered a mathematical shortcut: the optimal policy itself already defines an implicit reward! By rewriting the reward in terms of the policy-to-reference log-probability ratio, DPO trains stably with a simple supervised-style loss and half the memory.",
        visual: {
          type: "flow",
          nodes: [
            { icon: "⚖️", label: "Preference Pair", sub: "(x, y_w, y_l)", color: "#38bdf8" },
            { icon: "🧠", label: "Policy π_θ", sub: "log π_θ(y_w) & (y_l)", color: "#a78bfa" },
            { icon: "🧊", label: "Frozen π_ref", sub: "baseline log-probs", color: "#fbbf24" },
            { icon: "📐", label: "Implicit Margin", sub: "Δ = +1.8 → σ(Δ)", color: "#4ade80" }
          ],
          packet: "No separate Reward Model or PPO critic needed — direct gradient increases log π_θ(y_w) and decreases log π_θ(y_l)"
        }
      },
      {
        title: "The DPO Loss Made Intuitive",
        caption: "We pass the scaled preference margin through a sigmoid: when the chosen answer beats the rejected answer by a wide margin, the loss approaches zero.",
        narration: "Look at how clean the DPO objective is. Inside the sigmoid, we compute how much more the new policy favors the chosen answer y-w relative to the reference model, minus the same ratio for the rejected answer y-l, all scaled by beta. Plug in concrete numbers: suppose beta is 0.1, the chosen log-ratio is plus 4.0, and the rejected log-ratio is minus 2.0. The scaled margin is 0.1 times 6.0, which is 0.60. Sigmoid of 0.60 is 0.646, giving a negative log loss of 0.437 — smoothly pushing the margin even higher.",
        formula: "\\mathcal{L}_{\\text{DPO}}(\\theta) = -\\log \\sigma\\!\\left(\\beta \\log \\frac{\\pi_\\theta(y_w \\mid x)}{\\pi_{\\text{ref}}(y_w \\mid x)} - \\beta \\log \\frac{\\pi_\\theta(y_l \\mid x)}{\\pi_{\\text{ref}}(y_l \\mid x)}\\right)",
        formulaNote: "π_θ = trainable policy, π_ref = frozen SFT anchor, y_w/y_l = chosen/rejected replies, β = KL strength (e.g. 0.1). Example: margin 0.1×(4.0 − (−2.0)) = 0.60 → σ(0.60) = 0.646 → loss = 0.437.",
        visual: {
          type: "curve",
          kind: "sigmoid",
          xLabel: "Scaled Preference Margin  β·(Δ_chosen − Δ_rejected)",
          yLabel: "σ(margin)  Confidence",
          annotation: "Higher margin → σ → 1 → Loss → 0"
        }
      },
      {
        title: "Distillation: Teaching a Tiny Student Dark Knowledge",
        caption: "Instead of training a small model on rigid one-hot labels, distillation matches the rich soft probability distribution of a giant teacher.",
        narration: "Once you align a massive 70-billion-parameter teacher, how do you run its judgment on an iPhone? Enter knowledge distillation. A hard dataset label only says the next token is 'calendar' with probability 1.0 and everything else is 0.0. A giant teacher warmed by temperature T outputs rich soft probabilities: 72% calendar, 21% reminder, 6% note, and 1% weather. Those runner-up probabilities — called dark knowledge — teach a tiny 0.6B student the entire neighborhood of valid concepts in a fraction of the compute.",
        visual: {
          type: "svg",
          markup: `<svg viewBox="0 0 640 220" width="100%" height="100%" role="img" aria-label="Teacher to student knowledge distillation">
            <rect x="18" y="28" width="168" height="164" rx="14" fill="#182430" stroke="#a78bfa" stroke-width="2"/>
            <text x="102" y="54" text-anchor="middle" fill="#a78bfa" font-size="13" font-weight="700">Teacher (70B)</text>
            <text x="102" y="72" text-anchor="middle" fill="#94a3b8" font-size="10">Soft Logits (T = 2.0)</text>

            <text x="32" y="102" fill="#f8fafc" font-size="10.5">calendar</text>
            <rect x="92" y="92" width="76" height="11" rx="4" fill="#4ade80"/>
            <text x="32" y="126" fill="#cbd5e1" font-size="10.5">reminder</text>
            <rect x="92" y="116" width="38" height="11" rx="4" fill="#38bdf8"/>
            <text x="32" y="150" fill="#94a3b8" font-size="10.5">note</text>
            <rect x="92" y="140" width="16" height="11" rx="4" fill="#fbbf24"/>
            <text x="32" y="174" fill="#64748b" font-size="10.5">weather</text>
            <rect x="92" y="164" width="5" height="11" rx="4" fill="#fb7185"/>

            <path d="M 190 110 L 424 110" stroke="#fbbf24" stroke-width="2.5" class="v-dash" fill="none"/>
            <rect x="236" y="76" width="146" height="68" rx="10" fill="#0a0f15" stroke="#fbbf24" stroke-width="1.5" class="v-float"/>
            <text x="309" y="99" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">KL Divergence Loss</text>
            <text x="309" y="117" text-anchor="middle" fill="#cbd5e1" font-size="10">Transfers "dark knowledge"</text>
            <text x="309" y="132" text-anchor="middle" fill="#94a3b8" font-size="9.5">Runner-up probs matter!</text>

            <rect x="430" y="48" width="192" height="124" rx="14" fill="#182430" stroke="#4ade80" stroke-width="2" class="v-pulse"/>
            <text x="526" y="76" text-anchor="middle" fill="#4ade80" font-size="13.5" font-weight="700">Student (0.6B)</text>
            <text x="526" y="96" text-anchor="middle" fill="#cbd5e1" font-size="10.5">100× smaller · On-device ready</text>
            <rect x="454" y="112" width="144" height="40" rx="8" fill="#0a0f15" stroke="#38bdf8" stroke-width="1.2"/>
            <text x="526" y="129" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">Learns teacher's</text>
            <text x="526" y="144" text-anchor="middle" fill="#cbd5e1" font-size="10">calibration &amp; nuance</text>
          </svg>`
        }
      },
      {
        title: "Production Impact & Failure Mode to Test",
        caption: "Distillation + DPO is how tiny on-device models like Qwen 0.6B punch far above their weight — but always test for reward hacking.",
        narration: "This is the exact recipe behind modern small models like Qwen 0.6B used in NoteEchoes: distill broad reasoning from a frontier teacher, then apply preference tuning so the student outputs clean, bounded JSON instead of chatty prose. One critical failure mode to test before shipping is reward hacking and verbosity bias: if your preference pairs accidentally reward longer answers or overly cautious refusals, the aligned model will start refusing valid voice reminders just to play it safe.",
        visual: {
          type: "spotlight",
          icon: "🎯",
          headline: "Distill for Capacity, DPO for Judgment",
          metrics: [
            { value: "2×", label: "Less RAM (DPO vs PPO)", color: "#a78bfa" },
            { value: "100×", label: "Teacher → Student Shrink", color: "#4ade80" },
            { value: "β ≈ 0.1", label: "Typical KL Tether", color: "#fbbf24" }
          ],
          chips: ["Test: Verbosity Bias", "Test: Over-Refusal on Valid Prompts", "Freeze Reference π_ref"]
        }
      }
    ]
  },

  /* ==================== CHAPTER 26 ==================== */
  {
    id: "26",
    orbitLesson: "26",
    part: "Connect everything to your app",
    badge: "Chapter 26",
    accent: "#4ade80",
    duration: "~4 min",
    title: "Multimodal AI and the complete NoteEchoes journey",
    summary: "How raw 16 kHz audio waveforms become Mel-spectrogram tokens, tracing a real NoteEchoes voice note end-to-end on iPhone from mic to Swift EventKit.",
    scenes: [
      {
        title: "Why Transformers Cannot Eat Raw Audio Waveforms",
        caption: "Ten seconds of 16 kHz audio is 160,000 samples. Self-attention over raw samples would explode quadratically and crash an iPhone instantly.",
        narration: "When you tap record in NoteEchoes and speak for ten seconds, the iPhone microphone captures 16,000 amplitude measurements every single second — 160,000 raw numbers in a row. Why can't we feed those numbers straight into a Transformer? Because self-attention scales with sequence length squared. Attending across 160,000 points would demand 25.6 billion attention scores for a single short voice note, instantly exhausting mobile memory and battery.",
        visual: {
          type: "svg",
          markup: `<svg viewBox="0 0 640 220" width="100%" height="100%" role="img" aria-label="Raw 16kHz audio waveform explosion">
            <rect x="20" y="24" width="600" height="92" rx="12" fill="#0a0f15" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="36" y="46" fill="#38bdf8" font-size="11.5" font-weight="700">16 kHz Raw PCM Waveform (10 sec = 160,000 float samples)</text>
            <polyline points="34,82 46,66 54,98 62,56 70,104 78,68 86,92 94,74 102,88 114,54 122,108 130,60 138,100 146,70 158,86 170,80 182,58 190,104 198,64 206,96 218,76 230,84 242,52 250,110 258,62 266,98 278,70 290,90 302,78 314,60 322,102 330,68 342,92 354,78 366,54 374,106 382,66 394,96 406,72 418,88 430,80 442,58 450,104 458,64 470,96 482,74 494,86 506,60 514,102 526,68 538,94 550,76 562,84 574,78 590,82 606,82" fill="none" stroke="#4ade80" stroke-width="2" class="v-dash"/>

            <rect x="20" y="134" width="286" height="68" rx="12" fill="#182430" stroke="#fb7185" stroke-width="1.8" class="v-pulse"/>
            <text x="163" y="160" text-anchor="middle" fill="#fb7185" font-size="13" font-weight="700">Raw Attention: O(T²)</text>
            <text x="163" y="182" text-anchor="middle" fill="#cbd5e1" font-size="11">160,000² = 25.6 Billion pairs 💥</text>

            <rect x="334" y="134" width="286" height="68" rx="12" fill="#182430" stroke="#4ade80" stroke-width="1.8"/>
            <text x="477" y="160" text-anchor="middle" fill="#4ade80" font-size="13" font-weight="700">Mel-Spectrogram + Conv1D</text>
            <text x="477" y="182" text-anchor="middle" fill="#cbd5e1" font-size="11">Compresses to 500 frames (320× shorter)</text>
          </svg>`
        }
      },
      {
        title: "From Sound Waves to Mel-Spectrogram Tokens",
        caption: "We slice audio into overlapping 25ms windows, turn time into frequency bands spaced like human hearing, and stride with Conv1D into 50 Hz tokens.",
        narration: "How do multimodal models like Whisper solve this? First, we slice the 16 kilohertz waveform into tiny 25-millisecond windows advancing every 10 milliseconds. A Short-Time Fourier Transform converts each slice from raw air pressure into frequency energy, then groups frequencies into 80 Mel bands that mirror how human ears hear pitch. Finally, two strided 1D convolution layers halve the frame rate, turning 160,000 raw samples into just 500 dense audio tokens — right in the sweet spot for Transformer attention.",
        visual: {
          type: "flow",
          nodes: [
            { icon: "🎙️", label: "16 kHz PCM", sub: "160k samples / 10s", color: "#38bdf8" },
            { icon: "🌊", label: "STFT Windows", sub: "25ms win · 10ms hop", color: "#a78bfa" },
            { icon: "🎨", label: "80 Mel Bands", sub: "Log-frequency image", color: "#fbbf24" },
            { icon: "🧩", label: "Conv1D Stride-2", sub: "500 audio tokens", color: "#4ade80" }
          ],
          packet: "320× sequence compression turns raw sound into token vectors a Transformer encoder can attend over"
        }
      },
      {
        title: "Tracing a Real Voice Note End-to-End on iPhone",
        caption: "Every subsystem in NoteEchoes runs locally on the exact Apple Silicon accelerator built for its workload, guarded by deterministic Swift validation.",
        narration: "Let's trace a real six-second NoteEchoes voice note: 'Remind me to call Dr. Patel tomorrow at 3 PM about my blood test.' At 0.0 seconds, AVAudioEngine captures a 16-kilohertz mono buffer. By 0.3 seconds, Whisper runs on the Apple Neural Engine to emit clean text. At 0.9 seconds, Qwen 0.6B quantized to INT8 runs on the Apple GPU via MLX to extract structured JSON. At 1.1 seconds, the deterministic CoreV5 validator verifies the schema and ISO date. Finally, Swift's EventKit gate asks the user to confirm before touching Calendar or Reminders.",
        visual: {
          type: "timeline",
          steps: [
            { time: "0.0 s", label: "16 kHz PCM Capture", status: "ok", detail: "AVAudioEngine records 6s voice note (96,000 samples) fully offline" },
            { time: "0.3 s", label: "Whisper on Apple Neural Engine", status: "active", detail: "80-bin Mel-spectrogram → transcript: 'Call Dr. Patel tomorrow 3 PM'" },
            { time: "0.9 s", label: "Qwen 0.6B INT8 via MLX GPU", status: "active", detail: "Structured prompt → {\"intent\":\"reminder\",\"title\":\"Call Dr. Patel\",\"due\":\"...15:00\"}" },
            { time: "1.1 s", label: "CoreV5 Deterministic JSON Validator", status: "gate", detail: "Strict Swift Codable check: rejects hallucinated fields or invalid dates" },
            { time: "1.2 s", label: "Swift EventKit Confirmation Gate", status: "ok", detail: "User taps Save → writes safely to Apple Reminders with zero cloud upload" }
          ]
        }
      },
      {
        title: "The Mel Scale Made Intuitive",
        caption: "Human ears distinguish low pitches finely and compress high pitches logarithmically — the Mel formula bakes that biology into every audio token.",
        narration: "Why use the Mel scale instead of linear Hertz? Because human hearing is logarithmic. The jump from 100 Hertz to 200 Hertz sounds like a full octave, and the Mel formula maps that 100-Hertz step to 150 Mels. Jump the same 100 Hertz up at 5,000 to 5,100 Hertz, and your ear barely notices — the formula compresses it to just 23 Mels. Stacking those 80 Mel energies across time frames creates a compact 2D matrix that looks just like an image patch to the encoder.",
        formula: "m = 2595 \\log_{10}\\!\\left(1 + \\frac{f}{700}\\right)",
        formulaNote: "f = frequency in Hz, m = perceptual pitch in Mels. Example: 100→200 Hz spans +150 Mels (rich speech formants), while 5000→5100 Hz spans only +23 Mels.",
        visual: {
          type: "matrix",
          left: {
            label: "Mel-Spectrogram Patch",
            shape: "4 bands × 4 frames",
            rows: [
              ["0.12", "0.84", "0.91", "0.20"],
              ["0.08", "0.65", "0.78", "0.15"],
              ["0.02", "0.31", "0.42", "0.09"],
              ["0.01", "0.05", "0.08", "0.03"]
            ]
          },
          op: "→ Conv1D →",
          right: {
            label: "Audio Tokens",
            shape: "2 frames × d",
            rows: [
              ["[0.74, -0.31, 0.52]"],
              ["[0.61,  0.44, -0.18]"]
            ]
          }
        }
      },
      {
        title: "Turn the Knob: iPhone Memory Budget vs Quantization",
        caption: "Drag quantization bits from 4-bit to 16-bit to see why NoteEchoes chooses INT8 Qwen 0.6B to stay comfortably inside iOS RAM limits.",
        narration: "On an iPhone with 6 or 8 gigabytes of unified RAM, iOS reserves most memory for the OS and camera — a foreground app should stay safely under roughly 2.5 to 3 gigabytes or Jetsam kills it. Drag the quantization slider right now. At FP16, a 3-billion-parameter model alone eats 6 gigabytes and crashes immediately. Drop to 8-bit or 4-bit, and Qwen 0.6B plus Whisper Small together fit in under a single gigabyte, leaving plenty of room for Swift UI and KV cache.",
        visual: {
          type: "bars",
          title: "On-Device Weight Footprint vs Quantization Precision (iOS safe budget ≈ 2.5 GB)",
          items: [
            { label: "Whisper Small (0.24B)", value: 240, paramsB: 0.24, color: "#38bdf8" },
            { label: "Qwen 0.6B (NoteEchoes)", value: 600, paramsB: 0.6, color: "#4ade80" },
            { label: "Qwen 3B", value: 3000, paramsB: 3.0, color: "#fbbf24" },
            { label: "Llama 8B", value: 8000, paramsB: 8.0, color: "#fb7185" }
          ],
          interactive: {
            label: "Quantization Precision",
            min: 4,
            max: 16,
            step: 4,
            value: 8,
            suffix: "-bit",
            mode: "quant_gb"
          }
        }
      },
      {
        title: "Unified Memory Reality & The ASR Cascade Boundary",
        caption: "Apple Silicon shares one physical memory pool across CPU, GPU, and ANE — zero copies! Just guard against Whisper transcription errors cascading into the LLM.",
        narration: "Here is the hardware superpower behind NoteEchoes: Apple Silicon unified memory lets Whisper on the Neural Engine, Qwen on the GPU via MLX, and Swift EventKit on the CPU share one memory pool without slow PCIe copies. The single biggest failure mode to test is the ASR-to-LLM cascade: if background café noise makes Whisper transcribe '3 PM' as 'free PM', the LLM might invent a midnight timestamp. Your CoreV5 validator must catch ambiguous times and ask the user instead of silently saving a bad reminder.",
        visual: {
          type: "memory",
          title: "iPhone Unified Memory Pool (NoteEchoes Active Pipeline)",
          usedLabel: "~1.35 GB app",
          totalLabel: "6–8 GB Unified RAM",
          blocks: [
            { label: "Whisper Small (ANE)", size: "240 MB", color: "#38bdf8", tag: "INT8 / FP16" },
            { label: "Qwen 0.6B (MLX GPU)", size: "610 MB", color: "#4ade80", tag: "INT8 weights" },
            { label: "KV Cache + Activations", size: "180 MB", color: "#a78bfa", tag: "Short note ctx" },
            { label: "Swift UI + EventKit", size: "320 MB", color: "#fbbf24", tag: "CoreV5 gate" }
          ],
          arrows: ["Zero-copy Unified Memory bus", "Test: ASR mishearing ('3 PM' → 'free PM') caught by CoreV5"]
        }
      }
    ]
  },

  /* ==================== CHAPTER 27 ==================== */
  {
    id: "27",
    orbitLesson: "27",
    part: "Turn understanding into interview performance",
    badge: "Chapter 27",
    accent: "#fbbf24",
    duration: "~4 min",
    title: "Coding, SQL, system design and behavioral interviews",
    summary: "The 4-part senior AI interview framework (Problem & Constraints → Core Mechanism → Quantified Tradeoffs → Failure Modes & Evidence) across coding, SQL, system design, and behavioral rounds.",
    scenes: [
      {
        title: "Why Strong Engineers Still Fail AI Interviews",
        caption: "Jumping straight into buzzwords ('throw in a vector DB and GPT-4') hides your judgment. Interviewers score structured reasoning under constraints.",
        narration: "Many engineers who build great software still stumble in AI interviews. Why? Because when asked to design a RAG system or optimize a pipeline, they immediately dump buzzwords — vector database, chunking, reranker, fine-tuning — without ever asking about latency budgets, data freshness, or failure modes. Senior interviewers are not checking whether you memorized tool names; they are testing whether you derive architecture from first-principles constraints.",
        visual: {
          type: "compare",
          left: {
            title: "Buzzword Dumping (Weak Signal)",
            badge: "Avoid",
            color: "#fb7185",
            points: [
              "Jumps straight to tools before clarifying SLAs or scale",
              "Ignores memory footprint, p95 latency, and token cost",
              "Never mentions how to evaluate or catch hallucinations",
              "Behavioral stories say 'we improved it' with no metrics"
            ]
          },
          right: {
            title: "First-Principles Signal (Senior)",
            badge: "Target",
            color: "#4ade80",
            points: [
              "Pins down latency, privacy, QPS, and accuracy targets first",
              "Derives data structures, SQL plans, or model choices cleanly",
              "Quantifies bottlenecks with quick back-of-the-envelope math",
              "Proactively names 2 failure modes and how to test them"
            ]
          }
        }
      },
      {
        title: "The 4-Part Mental Framework for Every Round",
        caption: "Whether it's a coding problem, a SQL query, a system design board, or a behavioral story, walk the exact same four-beat arc.",
        narration: "Keep one reusable four-part mental map for every interview round. Beat one: Problem and Constraints — state the exact goal, scale, latency, and privacy limits. Beat two: Core Mechanism — explain the algorithm, SQL join strategy, or model pipeline from scratch. Beat three: Quantified Tradeoffs — put real numbers on Big-O time, memory gigabytes, or cost per million tokens. Beat four: Failure Modes and Evidence — name what breaks at the boundary and back it with an eval metric or shipped result.",
        visual: {
          type: "svg",
          markup: `<svg viewBox="0 0 640 220" width="100%" height="100%" role="img" aria-label="4-part senior AI interview framework">
            <rect x="16" y="48" width="136" height="124" rx="12" fill="#182430" stroke="#38bdf8" stroke-width="2"/>
            <text x="84" y="74" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">1. CONSTRAINTS</text>
            <text x="84" y="98" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">Problem Scope</text>
            <text x="84" y="122" text-anchor="middle" fill="#94a3b8" font-size="10">p95 latency, QPS</text>
            <text x="84" y="138" text-anchor="middle" fill="#94a3b8" font-size="10">RAM &amp; privacy</text>
            <text x="84" y="154" text-anchor="middle" fill="#94a3b8" font-size="10">Freshness SLA</text>

            <path d="M 152 110 L 174 110" stroke="#fbbf24" stroke-width="2.2" class="v-dash"/>

            <rect x="176" y="48" width="136" height="124" rx="12" fill="#182430" stroke="#a78bfa" stroke-width="2"/>
            <text x="244" y="74" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">2. MECHANISM</text>
            <text x="244" y="98" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">Core Design</text>
            <text x="244" y="122" text-anchor="middle" fill="#94a3b8" font-size="10">Algo / Data struct</text>
            <text x="244" y="138" text-anchor="middle" fill="#94a3b8" font-size="10">SQL index / plan</text>
            <text x="244" y="154" text-anchor="middle" fill="#94a3b8" font-size="10">Retrieval + LLM</text>

            <path d="M 312 110 L 334 110" stroke="#fbbf24" stroke-width="2.2" class="v-dash"/>

            <rect x="336" y="48" width="136" height="124" rx="12" fill="#182430" stroke="#fbbf24" stroke-width="2" class="v-pulse"/>
            <text x="404" y="74" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">3. TRADEOFFS</text>
            <text x="404" y="98" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">Quantify Math</text>
            <text x="404" y="122" text-anchor="middle" fill="#94a3b8" font-size="10">O(N log K) time</text>
            <text x="404" y="138" text-anchor="middle" fill="#94a3b8" font-size="10">GB RAM &amp; KV</text>
            <text x="404" y="154" text-anchor="middle" fill="#94a3b8" font-size="10">$/1M tokens</text>

            <path d="M 472 110 L 494 110" stroke="#fbbf24" stroke-width="2.2" class="v-dash"/>

            <rect x="496" y="48" width="128" height="124" rx="12" fill="#182430" stroke="#4ade80" stroke-width="2" class="v-float"/>
            <text x="560" y="74" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">4. EVIDENCE</text>
            <text x="560" y="98" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">Failure &amp; Eval</text>
            <text x="560" y="122" text-anchor="middle" fill="#94a3b8" font-size="10">Edge-case test</text>
            <text x="560" y="138" text-anchor="middle" fill="#94a3b8" font-size="10">Golden eval set</text>
            <text x="560" y="154" text-anchor="middle" fill="#94a3b8" font-size="10">Shipped proof</text>
          </svg>`
        }
      },
      {
        title: "Connecting Coding, SQL, and System Design",
        caption: "Real AI systems unify all three: SQL filters and deduplicates records, coding merges Top-K scores in O(N log K), and serving streams grounded answers.",
        narration: "Notice how coding, SQL, and system design are really three views of the same AI pipeline. Suppose you're designing semantic search over ten million support tickets. At the SQL layer, you filter by tenant ID and deduplicate ticket revisions using a ROW_NUMBER window function on a partitioned index. At the coding layer, you fuse BM25 and vector scores using Reciprocal Rank Fusion and a min-heap of size K in O of N log K time. At the system layer, you stream tokens with prompt caching and citation checks.",
        visual: {
          type: "layers",
          inputLabel: "User Query + Tenant ID (10M Support Tickets)",
          outputLabel: "Cited Summary under 1.5s p95 SLA",
          stack: [
            { label: "System Layer: LLM Serving + Grounded Guardrails", sub: "vLLM continuous batching · prompt cache · citation validator", color: "#4ade80" },
            { label: "Coding Layer: Hybrid Fusion + Min-Heap Top-K", sub: "O(N log K) RRF merge of BM25 + dense ANN candidates", color: "#fbbf24" },
            { label: "SQL Layer: Partitioned Filter + Window Dedup", sub: "WHERE tenant_id = ? · ROW_NUMBER() OVER (PARTITION BY doc_id)", color: "#38bdf8" }
          ]
        }
      },
      {
        title: "Quantified Latency Budgeting Made Intuitive",
        caption: "A 15-second latency equation immediately reveals where engineering effort actually pays off: autoregressive token decoding usually dominates wall-clock time.",
        narration: "Nothing impresses a system design interviewer faster than a crisp latency budget. Total end-to-end time equals embedding time, plus vector search, plus reranking, plus time-to-first-token, plus output length divided by decode speed. Plug in realistic numbers for a 1.5-second SLA: 15 milliseconds to embed, 25 milliseconds for ANN search, 80 milliseconds to rerank, 180 milliseconds TTFT, and 100 output tokens at 85 tokens per second — which is 1,176 milliseconds. Instantly you prove that decoding is 80% of total latency, so streaming or shrinking output length beats micro-optimizing vector search.",
        formula: "T_{\\text{total}} = T_{\\text{embed}} + T_{\\text{ANN}} + T_{\\text{rerank}} + \\text{TTFT} + \\frac{N_{\\text{out}}}{R_{\\text{tok/s}}}",
        formulaNote: "Example for 1.5s SLA: 15ms + 25ms + 80ms + 180ms + (100 tok / 85 tok/s = 1,176ms) = 1,476ms total. Decode accounts for ~80% of wall-clock time!",
        visual: {
          type: "bars",
          title: "End-to-End RAG Latency Breakdown (Total = 1,476 ms)",
          max: 1200,
          unit: " ms",
          items: [
            { label: "Query Embedding", value: 15, color: "#38bdf8", note: "15 ms (1%)" },
            { label: "Vector ANN Search", value: 25, color: "#a78bfa", note: "25 ms (2%)" },
            { label: "Cross-Encoder Rerank", value: 80, color: "#fbbf24", note: "80 ms (5%)" },
            { label: "LLM Prefill (TTFT)", value: 180, color: "#4ade80", note: "180 ms (12%)" },
            { label: "Autoregressive Decode", value: 1176, color: "#fb7185", note: "1,176 ms (80%)" }
          ]
        }
      },
      {
        title: "Behavioral Rounds: Upgrading STAR to STAR-E",
        caption: "Generic 'we improved accuracy' answers blend into the crowd. Adding quantified Evidence and Tradeoffs flips the rubric to senior level.",
        narration: "In behavioral interviews, standard STAR — Situation, Task, Action, Result — is only half the battle. Upgrade it to STAR-E by ending with Evidence and Tradeoffs. Instead of saying 'I quantized a model to make our iPhone app faster,' say: 'Moving Qwen 0.6B from FP16 to INT8 cut weight RAM by 50%, from 1.2 gigabytes to 610 megabytes, keeping the app below iOS Jetsam limits while holding JSON schema pass rate within 1.2% across 200 real voice evals.' That single sentence proves ownership, measurement, and engineering honesty.",
        visual: {
          type: "svg",
          markup: `<svg viewBox="0 0 640 220" width="100%" height="100%" role="img" aria-label="STAR-E behavioral upgrade diagram">
            <rect x="20" y="24" width="600" height="74" rx="12" fill="#0a0f15" stroke="#fb7185" stroke-width="1.5"/>
            <text x="38" y="48" fill="#fb7185" font-size="11.5" font-weight="700">VAGUE ANSWER (L4 Signal)</text>
            <text x="38" y="72" fill="#cbd5e1" font-size="12">"We quantized the local LLM so it ran faster and used less memory on mobile."</text>

            <path d="M 320 98 L 320 124" stroke="#fbbf24" stroke-width="2.5" class="v-dash"/>
            <text x="334" y="116" fill="#fbbf24" font-size="10.5" font-weight="700">+ Quantified Tradeoff &amp; Eval Evidence</text>

            <rect x="20" y="128" width="600" height="78" rx="12" fill="#182430" stroke="#4ade80" stroke-width="2" class="v-pulse"/>
            <text x="38" y="152" fill="#4ade80" font-size="11.5" font-weight="700">STAR-E ANSWER (Senior L5+ Signal)</text>
            <text x="38" y="174" fill="#f8fafc" font-size="11.5">"INT8 cut Qwen 0.6B RAM 50% (1.2 GB → 610 MB), eliminating iOS OOM crashes,</text>
            <text x="38" y="192" fill="#f8fafc" font-size="11.5">with &lt;1.2% schema drop verified across 200 golden voice-note evals."</text>
          </svg>`
        }
      },
      {
        title: "Real-World Impact & The Scope-Drift Failure Mode",
        caption: "Time-box every interview phase so you always reach evaluation, guardrails, and monitoring — never spend 25 minutes on one box.",
        narration: "When you walk into an interview armed with your own shipped projects — like NoteEchoes on-device MLX plus an enterprise RAG architecture — every abstract question becomes concrete. The failure mode to guard against is unbounded scope drift: spending twenty-five minutes debating embedding dimensions while leaving evaluation metrics, safety guardrails, and failure recovery completely blank. Budget your clock deliberately so every design finishes with how you measure and protect it in production.",
        visual: {
          type: "spotlight",
          icon: "🧭",
          headline: "Time-Box Every Round to Reach Eval & Guardrails",
          metrics: [
            { value: "5 min", label: "Clarify Constraints", color: "#38bdf8" },
            { value: "20 min", label: "Mechanism + Math", color: "#fbbf24" },
            { value: "10 min", label: "Failures + Evals", color: "#4ade80" }
          ],
          chips: ["Avoid: Scope Drift", "Show Real Eval Numbers", "Separate Shipped vs Planned"]
        }
      }
    ]
  },

  /* ==================== CHAPTER 28 ==================== */
  {
    id: "28",
    orbitLesson: "28",
    part: "Turn understanding into interview performance",
    badge: "Chapter 28",
    accent: "#38bdf8",
    duration: "~4 min",
    title: "Your capstone and a learning plan that allows understanding",
    summary: "Assembling one defensible end-to-end voice/document AI system, separating shipped reality from planned ideas, and designing hybrid edge-cloud routing.",
    scenes: [
      {
        title: "Tutorial Graveyard vs One Defensible Capstone",
        caption: "Ten half-finished notebooks prove nothing. One end-to-end system with real data, strict boundaries, and a golden eval suite proves everything.",
        narration: "A common trap when learning AI engineering is the tutorial graveyard: ten disconnected Jupyter notebooks that only work on toy prompts, with no evaluation harness and no clear line between what is actually built versus what is hand-waved. A defensible capstone flips that completely. You assemble one complete, inspectable voice or document AI system where every layer — ingestion, routing, model inference, deterministic validation, and evaluation — can be defended line by line.",
        visual: {
          type: "compare",
          left: {
            title: "Tutorial Graveyard",
            badge: "Fragile",
            color: "#fb7185",
            points: [
              "10 isolated notebooks with hardcoded toy prompts",
              "Blurs shipped code with speculative roadmap slides",
              "No versioned eval set — 'looks good to me' testing",
              "Falls apart under follow-up architecture questions"
            ]
          },
          right: {
            title: "Defensible Capstone",
            badge: "Hireable",
            color: "#4ade80",
            points: [
              "1 cohesive end-to-end voice/doc system in production or live demo",
              "Explicit ledger separating Shipped vs Planned features",
              "100+ golden test cases tracking latency, cost, and error buckets",
              "Every design choice backed by a concrete tradeoff"
            ]
          }
        }
      },
      {
        title: "Hybrid Edge-Cloud Routing from First Principles",
        caption: "Not every request belongs in the cloud — and not every request fits on-device. A lightweight local router sends each task to the right tier.",
        narration: "How do modern AI products balance privacy, zero marginal cost, and frontier reasoning? Through hybrid edge-cloud routing. Every incoming voice note or document hits a fast local router first. Short, private, structured tasks — like extracting a personal reminder or searching local notes — stay 100% on-device via Whisper and Qwen 0.6B with zero network latency and zero API spend. Only complex multi-document synthesis or low-confidence cases escalate over a PII-scrubbed gateway to a large cloud LLM.",
        visual: {
          type: "svg",
          markup: `<svg viewBox="0 0 640 220" width="100%" height="100%" role="img" aria-label="Hybrid edge-cloud routing architecture">
            <rect x="16" y="78" width="114" height="64" rx="12" fill="#182430" stroke="#38bdf8" stroke-width="1.8"/>
            <text x="73" y="106" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">Voice / Doc</text>
            <text x="73" y="124" text-anchor="middle" fill="#94a3b8" font-size="10">User Request</text>

            <path d="M 130 110 L 176 110" stroke="#38bdf8" stroke-width="2.2" class="v-dash"/>

            <polygon points="244,58 310,110 244,162 178,110" fill="#182430" stroke="#fbbf24" stroke-width="2" class="v-pulse"/>
            <text x="244" y="106" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">Local Router</text>
            <text x="244" y="122" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Privacy + Conf.</text>

            <path d="M 284 88 L 392 52" stroke="#4ade80" stroke-width="2.5" class="v-dash" fill="none"/>
            <text x="336" y="56" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">80% Local</text>

            <path d="M 284 132 L 392 168" stroke="#38bdf8" stroke-width="2.2" class="v-dash" fill="none"/>
            <text x="336" y="172" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">20% Escalate</text>

            <rect x="396" y="20" width="226" height="68" rx="12" fill="#0a0f15" stroke="#4ade80" stroke-width="2" class="v-float"/>
            <text x="509" y="45" text-anchor="middle" fill="#4ade80" font-size="12.5" font-weight="700">On-Device (MLX / ANE)</text>
            <text x="509" y="64" text-anchor="middle" fill="#cbd5e1" font-size="10.5">$0 cost · 0.8s · 100% Private</text>

            <rect x="396" y="132" width="226" height="68" rx="12" fill="#0a0f15" stroke="#38bdf8" stroke-width="2"/>
            <text x="509" y="157" text-anchor="middle" fill="#38bdf8" font-size="12.5" font-weight="700">Cloud Frontier LLM</text>
            <text x="509" y="176" text-anchor="middle" fill="#cbd5e1" font-size="10.5">PII-redacted · Multi-doc synthesis</text>
          </svg>`
        }
      },
      {
        title: "Assembling the Full Capstone Pipeline",
        caption: "Every chapter you studied clicks into one cohesive loop: capture, route, retrieve or extract, validate deterministically, and measure on golden evals.",
        narration: "Watch how every concept from this entire course locks together into one capstone pipeline. Raw voice or PDF input enters ingestion and chunking. The hybrid router picks local MLX or cloud RAG. The model produces a structured output or cited answer. A deterministic schema and citation validator enforces hard contracts before any side effect happens. Finally, every change is scored against a frozen golden eval harness that logs latency, cost, and error buckets.",
        visual: {
          type: "flow",
          nodes: [
            { icon: "📥", label: "Ingest", sub: "Voice / PDF", color: "#38bdf8" },
            { icon: "🔀", label: "Hybrid Router", sub: "Local vs Cloud", color: "#fbbf24" },
            { icon: "🧠", label: "Model / RAG", sub: "MLX or vLLM", color: "#a78bfa" },
            { icon: "🛡️", label: "Validator", sub: "Schema + Citations", color: "#4ade80" },
            { icon: "📊", label: "Eval Harness", sub: "100+ Golden Cases", color: "#fb7185" }
          ],
          packet: "Every commit runs the golden eval suite before shipping — turning guesswork into measurable engineering"
        }
      },
      {
        title: "The Economics of Hybrid Routing Made Intuitive",
        caption: "Expected cost and latency are simple weighted averages — resolving 80% of traffic locally slashes API bills by 80% and cuts average wait time in half.",
        narration: "You can prove the value of hybrid routing in one clean expectation formula. Expected cost equals the local share times zero dollars, plus the cloud share times cloud cost per request. Expected latency is the same weighted average. Plug in real numbers: if 80% of requests finish locally at zero dollars in 0.8 seconds, and only 20% escalate to a cloud model at 1.5 cents in 2.6 seconds, your average cost plummets from 1.5 cents down to 0.3 cents, and average latency drops from 2.6 seconds to 1.16 seconds.",
        formula: "\\mathbb{E}[C] = (1 - p_{\\text{local}}) \\cdot C_{\\text{cloud}}, \\qquad \\mathbb{E}[L] = p_{\\text{local}} L_{\\text{local}} + (1 - p_{\\text{local}}) L_{\\text{cloud}}",
        formulaNote: "p_local = fraction handled on-device (0.80). With C_cloud = $0.015, L_local = 0.8s, L_cloud = 2.6s: E[C] = $0.003/req (80% savings) and E[L] = 1.16s.",
        visual: {
          type: "bars",
          title: "Average Latency Comparison (80% Local / 20% Cloud Hybrid)",
          max: 2.8,
          unit: " s",
          items: [
            { label: "100% Cloud Only", value: 2.60, color: "#fb7185", note: "2.60 s · $0.015/req" },
            { label: "Hybrid (80% Local)", value: 1.16, color: "#38bdf8", note: "1.16 s · $0.003/req" },
            { label: "100% Local On-Device", value: 0.80, color: "#4ade80", note: "0.80 s · $0.000/req" }
          ]
        }
      },
      {
        title: "Separating Shipped Reality from Roadmap + Learning Loop",
        caption: "Intellectual honesty builds instant trust: explicitly tag what is shipped, what is benchmarked, and what is planned — and study by building and breaking.",
        narration: "The hallmark of a principal-minded engineer is an honest status ledger. Never present a whiteboard idea as shipped code. Tag every component clearly: Shipped and measured in production, Benchmarked prototype, or Planned roadmap with clear entry criteria. Pair that with a sustainable learning plan: don't passively binge papers — pick one mechanism each week, build a tiny runnable version, deliberately break one knob to see it fail, and explain it aloud from first principles.",
        visual: {
          type: "timeline",
          steps: [
            { time: "Tier 1", label: "Shipped & Measured", status: "ok", detail: "Live code + reproducible eval table (e.g., NoteEchoes MLX + CoreV5)" },
            { time: "Tier 2", label: "Benchmarked Prototype", status: "active", detail: "Working local experiment with recorded latency & accuracy numbers" },
            { time: "Tier 3", label: "Planned Roadmap", status: "gate", detail: "Explicitly labeled as future work with clear trigger thresholds" },
            { time: "Weekly", label: "Build → Break → Teach Loop", status: "ok", detail: "Code a 50-line slice, turn one knob too far, explain the failure aloud" }
          ]
        }
      },
      {
        title: "Real-World Impact & Router Miscalibration",
        caption: "A capstone README with an architecture diagram, eval table, and failure postmortem speaks louder than any resume bullet — just test router thresholds!",
        narration: "Package your capstone with three artifacts: a crisp architecture diagram, a real evaluation table showing failure buckets, and a short postmortem of the hardest bug you fixed. And always test the router miscalibration boundary: if your local confidence threshold is too lax, the tiny on-device model will confidently botch a complex query instead of escalating; if it is too strict, private user notes will leak unnecessarily to the cloud.",
        visual: {
          type: "spotlight",
          icon: "🚀",
          headline: "One Defensible System Beats Ten Toy Demos",
          metrics: [
            { value: "80%", label: "Cloud Cost Saved", color: "#4ade80" },
            { value: "100+", label: "Golden Eval Cases", color: "#38bdf8" },
            { value: "3 Tiers", label: "Shipped / Proto / Plan", color: "#fbbf24" }
          ],
          chips: ["Test: Overconfident Local Routing", "Test: PII Redaction Before Escalation", "Keep README Honest"]
        }
      }
    ]
  },

  /* ==================== CHAPTER 29 ==================== */
  {
    id: "29",
    orbitLesson: "29",
    part: "Keep beside your experiments",
    badge: "Chapter 29",
    accent: "#fb7185",
    duration: "~4 min",
    title: "Your parameter map and a gentle glossary",
    summary: "Visually mapping the 6 master knobs of any LLM system (learning rate, temperature, top-p, LoRA rank r, chunk size, quantization bits) and what breaks when each is too low vs too high.",
    scenes: [
      {
        title: "The Blind Knob-Twiddling Trap",
        caption: "Turning three hyperparameters at once makes debugging impossible — you never know whether retrieval, optimization, or decoding caused the change.",
        narration: "Every AI engineer has hit this wall: your RAG chatbot starts hallucinating, so in one frantic commit you lower temperature, double the chunk size, switch quantization to 4-bit, and bump LoRA rank. The score moves slightly, and now you have zero idea what helped and what hurt! The cure is a mental parameter map: know exactly which stage each knob controls and what its two failure extremes look like.",
        visual: {
          type: "svg",
          markup: `<svg viewBox="0 0 640 220" width="100%" height="100%" role="img" aria-label="Six tangled LLM knobs warning diagram">
            <rect x="20" y="18" width="600" height="184" rx="14" fill="#0a0f15" stroke="#fb7185" stroke-width="1.6"/>
            <text x="320" y="44" text-anchor="middle" fill="#fb7185" font-size="13" font-weight="700">⚠ Blindly Turning Multiple Knobs Confounds Cause &amp; Effect</text>

            <g transform="translate(88,108)">
              <circle r="28" fill="#182430" stroke="#38bdf8" stroke-width="2.5"/>
              <line x1="0" y1="0" x2="16" y2="-16" stroke="#fb7185" stroke-width="3" stroke-linecap="round"/>
              <text x="0" y="48" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="700">LR (η)</text>
            </g>
            <g transform="translate(181,108)">
              <circle r="28" fill="#182430" stroke="#fbbf24" stroke-width="2.5"/>
              <line x1="0" y1="0" x2="-18" y2="-12" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
              <text x="0" y="48" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="700">Temp (T)</text>
            </g>
            <g transform="translate(274,108)">
              <circle r="28" fill="#182430" stroke="#a78bfa" stroke-width="2.5"/>
              <line x1="0" y1="0" x2="20" y2="8" stroke="#a78bfa" stroke-width="3" stroke-linecap="round"/>
              <text x="0" y="48" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="700">Top-p</text>
            </g>
            <g transform="translate(367,108)">
              <circle r="28" fill="#182430" stroke="#4ade80" stroke-width="2.5"/>
              <line x1="0" y1="0" x2="0" y2="-22" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
              <text x="0" y="48" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="700">LoRA r</text>
            </g>
            <g transform="translate(460,108)">
              <circle r="28" fill="#182430" stroke="#38bdf8" stroke-width="2.5"/>
              <line x1="0" y1="0" x2="-15" y2="16" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
              <text x="0" y="48" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="700">Chunk C</text>
            </g>
            <g transform="translate(553,108)">
              <circle r="28" fill="#182430" stroke="#fb7185" stroke-width="2.5" class="v-pulse"/>
              <line x1="0" y1="0" x2="18" y2="-10" stroke="#fb7185" stroke-width="3" stroke-linecap="round"/>
              <text x="0" y="48" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="700">Quant b</text>
            </g>

            <text x="320" y="188" text-anchor="middle" fill="#94a3b8" font-size="11">Rule: Diagnose which lifecycle stage failed first — then move ONE knob at a time.</text>
          </svg>`
        }
      },
      {
        title: "Organizing the 6 Master Knobs by Lifecycle Stage",
        caption: "Every knob belongs to one of four layers: Training, Indexing, Compression, or Decoding. Match the symptom to the layer before touching a dial.",
        narration: "Instead of memorizing a flat glossary, group the six master knobs by where they live in the AI lifecycle. During Training and Adaptation, Learning Rate controls step size and LoRA rank r controls adapter capacity. During Indexing, Chunk Size controls retrieval granularity. During Compression, Quantization bits trade weight memory for numeric precision. And during Decoding at inference time, Temperature and Top-p shape how tokens are sampled from the probability distribution.",
        visual: {
          type: "layers",
          inputLabel: "Raw Data & Base Weights",
          outputLabel: "Controlled, Reproducible Model Output",
          stack: [
            { label: "4. Decoding Layer — Temperature (T) & Top-p", sub: "Shapes next-token randomness at inference (zero retraining)", color: "#fb7185" },
            { label: "3. Serving Layer — Quantization Bits (b)", sub: "FP16 / INT8 / INT4 tradeoff between RAM, speed, and precision", color: "#fbbf24" },
            { label: "2. Indexing Layer — Chunk Size (C)", sub: "Splits documents for embedding precision vs surrounding context", color: "#38bdf8" },
            { label: "1. Training Layer — Learning Rate (η) & LoRA Rank (r)", sub: "Controls optimization stability and adapter expressiveness", color: "#4ade80" }
          ]
        }
      },
      {
        title: "The Master 6-Knob Failure Map (Too Low vs Too High)",
        caption: "Keep this chart beside your experiments: every single knob has a recognizable failure signature when pushed too low or too high.",
        narration: "Here is your desk reference for all six master knobs. Too low a learning rate stalls training; too high diverges to NaN. Too low a temperature loops robotically; too high babbles gibberish. Too low a top-p forces narrow clichés; too high admits noisy tail tokens. Too low a LoRA rank underfits; too high overfits and wastes memory. Too small a chunk loses surrounding context; too large dilutes the embedding vector. And too few quantization bits spike perplexity, while too many trigger out-of-memory crashes.",
        visual: {
          type: "svg",
          markup: `<svg viewBox="0 0 640 220" width="100%" height="100%" role="img" aria-label="Master 6-knob failure map table">
            <rect x="12" y="10" width="616" height="200" rx="12" fill="#0a0f15" stroke="#334155" stroke-width="1.2"/>
            <text x="26" y="31" fill="#94a3b8" font-size="10.5" font-weight="700">KNOB</text>
            <text x="150" y="31" fill="#38bdf8" font-size="10.5" font-weight="700">TOO LOW</text>
            <text x="330" y="31" fill="#4ade80" font-size="10.5" font-weight="700">SWEET SPOT</text>
            <text x="488" y="31" fill="#fb7185" font-size="10.5" font-weight="700">TOO HIGH</text>
            <line x1="20" y1="39" x2="620" y2="39" stroke="#1e293b" stroke-width="1"/>

            <text x="26" y="61" fill="#f8fafc" font-size="11" font-weight="700">1. Learning Rate η</text>
            <text x="150" y="61" fill="#cbd5e1" font-size="10.5">Training stalls / crawls</text>
            <text x="330" y="61" fill="#4ade80" font-size="10.5">1e-4 to 3e-4 (LoRA)</text>
            <text x="488" y="61" fill="#fb7185" font-size="10.5">Loss bounces / NaN</text>

            <text x="26" y="89" fill="#f8fafc" font-size="11" font-weight="700">2. Temperature T</text>
            <text x="150" y="89" fill="#cbd5e1" font-size="10.5">Robotic repetition</text>
            <text x="330" y="89" fill="#4ade80" font-size="10.5">0.0 JSON · 0.7 chat</text>
            <text x="488" y="89" fill="#fb7185" font-size="10.5">Incoherent gibberish</text>

            <text x="26" y="117" fill="#f8fafc" font-size="11" font-weight="700">3. Nucleus Top-p</text>
            <text x="150" y="117" fill="#cbd5e1" font-size="10.5">Rigid / narrow phrasing</text>
            <text x="330" y="117" fill="#4ade80" font-size="10.5">0.85 to 0.95</text>
            <text x="488" y="117" fill="#fb7185" font-size="10.5">1.0 admits tail junk</text>

            <text x="26" y="145" fill="#f8fafc" font-size="11" font-weight="700">4. LoRA Rank r</text>
            <text x="150" y="145" fill="#cbd5e1" font-size="10.5">Underfits new task</text>
            <text x="330" y="145" fill="#4ade80" font-size="10.5">r = 8 to 32</text>
            <text x="488" y="145" fill="#fb7185" font-size="10.5">Overfits + extra RAM</text>

            <text x="26" y="173" fill="#f8fafc" font-size="11" font-weight="700">5. Chunk Size C</text>
            <text x="150" y="173" fill="#cbd5e1" font-size="10.5">Snips away context</text>
            <text x="330" y="173" fill="#4ade80" font-size="10.5">256–512 tok + overlap</text>
            <text x="488" y="173" fill="#fb7185" font-size="10.5">Dilutes vector signal</text>

            <text x="26" y="201" fill="#f8fafc" font-size="11" font-weight="700">6. Quant Bits b</text>
            <text x="150" y="201" fill="#cbd5e1" font-size="10.5">2-bit perplexity spike</text>
            <text x="330" y="201" fill="#4ade80" font-size="10.5">INT4 / INT8 sweet spot</text>
            <text x="488" y="201" fill="#fb7185" font-size="10.5">FP32 OOMs mobile GPU</text>
          </svg>`
        }
      },
      {
        title: "Turn the Knob Live: Softmax Temperature",
        caption: "Drag Temperature T from 0.2 to 2.0 and watch how dividing logits before softmax sharpens or flattens the next-token probability distribution.",
        narration: "Let's feel one of those knobs mathematically right now. Temperature T divides every raw logit z-i right before softmax. Drag the slider down toward 0.2: the largest logit — 'tomorrow' — explodes relative to the rest, soaking up nearly 100% of the probability mass, which is ideal for deterministic JSON extraction. Now drag T up to 1.8: the gaps shrink, flattening the bars so low-probability tail words like 'maybe' or 'banana' suddenly steal real sampling probability.",
        formula: "p_i(T) = \\frac{\\exp(z_i / T)}{\\sum_{j=1}^{V} \\exp(z_j / T)}",
        formulaNote: "z_i = raw model logit for token i, T = temperature. As T → 0, softmax approaches argmax (greedy); as T → ∞, it approaches a uniform random draw.",
        visual: {
          type: "bars",
          title: "Next-Token Probabilities for 'Schedule the dentist for ___'",
          items: [
            { label: "\"tomorrow\" (z = 4.2)", value: 62, logit: 4.2, color: "#4ade80" },
            { label: "\"Monday\" (z = 3.4)", value: 28, logit: 3.4, color: "#38bdf8" },
            { label: "\"soon\" (z = 2.1)", value: 7, logit: 2.1, color: "#fbbf24" },
            { label: "\"maybe\" (z = 0.8)", value: 2, logit: 0.8, color: "#a78bfa" },
            { label: "\"banana\" (z = -0.5)", value: 1, logit: -0.5, color: "#fb7185" }
          ],
          interactive: {
            label: "Temperature (T)",
            min: 0.2,
            max: 2.0,
            step: 0.1,
            value: 1.0,
            suffix: "",
            mode: "softmax_temp"
          }
        }
      },
      {
        title: "Cause & Effect: Learning Rate Instability",
        caption: "When training loss spikes or bounces across the valley, turn down the learning rate — never mistake an optimization bug for a decoding bug.",
        narration: "Now contrast decoding with training. If your fine-tuning loss oscillates wildly like this red zigzag curve, the learning rate step size eta is overshooting the valley floor on every gradient update. Dropping temperature at inference won't fix a corrupted checkpoint! Instead, cut the learning rate by 3× to 10×, add a short linear warmup, and clip gradient norms so weights descend smoothly into the green minimum.",
        visual: {
          type: "curve",
          kind: "lr_bounce",
          xLabel: "Weight Parameter θ",
          yLabel: "Training Loss L(θ)",
          annotation: "Fix bounce: lower η + warmup + grad clip"
        }
      },
      {
        title: "Real-World Impact & The Confounded Ablation Trap",
        caption: "Disciplined ablation — fixing the random seed and changing one knob per run — is what separates repeatable AI engineering from superstition.",
        narration: "Keep a simple lab notebook beside every experiment: freeze your eval dataset, fix the random seed, and change exactly one knob per run. Whether you're tuning NoteEchoes INT8 extraction on Apple Silicon or chunk overlap in an enterprise vLLM RAG stack, the failure mode to test against is confounded ablation — changing chunk size and temperature in the same commit and crediting the wrong dial for a noisy 2% bump.",
        visual: {
          type: "spotlight",
          icon: "🎛️",
          headline: "One Knob, One Seed, One Frozen Eval Set",
          metrics: [
            { value: "6", label: "Master LLM Knobs", color: "#fb7185" },
            { value: "1", label: "Change Per Run", color: "#4ade80" },
            { value: "T = 0.0", label: "JSON Extraction Default", color: "#38bdf8" }
          ],
          chips: ["Avoid: Confounded Ablation", "Log Seed + Config", "Match Symptom to Layer"]
        }
      }
    ]
  },

  /* ==================== CHAPTER 30 ==================== */
  {
    id: "30",
    orbitLesson: "30",
    part: "Build it when you are ready",
    badge: "Chapter 30",
    accent: "#4ade80",
    duration: "~4 min",
    title: "Optional workshop: read and run the complete tiny decoder",
    summary: "Walking visually through the complete runnable tiny decoder from raw UTF-8 text and shifted targets (x, y) to causal Transformer blocks, AdamW training, checkpointing, and autoregressive sampling.",
    scenes: [
      {
        title: "Black-Box API vs Glass-Box Tiny Decoder",
        caption: "Calling a hosted API hides every tensor behind HTTP. Reading a complete 180-line tiny decoder turns the entire LLM stack into glass.",
        narration: "You have learned embeddings, causal self-attention, residual streams, AdamW, and decoding. Yet as long as you only call a cloud API, an LLM can still feel like a black box. When you read and run a complete 180-line tiny decoder in PyTorch or MLX, the mystery vanishes forever: you can print every tensor shape, watch the loss fall from natural log of vocabulary size, and see the exact same architecture that powers frontier models.",
        visual: {
          type: "compare",
          left: {
            title: "Hosted API (Black Box)",
            badge: "Opaque",
            color: "#fb7185",
            points: [
              "Single HTTP POST hides tokenization and masking",
              "You never inspect logits, gradients, or attention maps",
              "Hard to build intuition for why memory or loss spikes",
              "Easy to treat LLM behavior as magic"
            ]
          },
          right: {
            title: "Tiny Decoder (~180 Lines)",
            badge: "Glass Box",
            color: "#4ade80",
            points: [
              "Raw UTF-8 text → integer IDs → shifted (x, y) batches",
              "Explicit causal mask, LayerNorm, MLP, and residuals",
              "Inspectable AdamW step, val loss, and best.pt checkpoint",
              "Exact same core loop as GPT, Llama, and Qwen"
            ]
          }
        }
      },
      {
        title: "From Raw UTF-8 Text to Shifted Targets (x, y)",
        caption: "Slicing one sequence into x = tokens[:-1] and y = tokens[1:] turns every single position into a parallel next-token training example.",
        narration: "Step one of the tiny decoder is turning raw UTF-8 text into shifted training pairs. Take the string 'Orbit AI' encoded as integer IDs. The input sequence x takes every token except the last, and the target sequence y shifts left by one position. Because of causal masking, a single forward pass of length T simultaneously trains the model to predict 'r' from 'O', 'b' from 'Or', 'i' from 'Orb', all the way to 'I' from 'Orbit A' — T training signals in one matrix multiply!",
        visual: {
          type: "tokens",
          input: "x = tokens[:-1]  →  predict  y = tokens[1:]  at every position in parallel",
          items: [
            { text: "O → r", id: 79, vec: [0.8, -0.3, 0.5, 0.2] },
            { text: "r → b", id: 114, vec: [-0.4, 0.7, 0.3, -0.6] },
            { text: "b → i", id: 98, vec: [0.5, 0.4, -0.8, 0.1] },
            { text: "i → t", id: 105, vec: [0.2, -0.5, 0.6, 0.7] },
            { text: "t → _", id: 116, vec: [-0.7, 0.2, 0.4, 0.5] },
            { text: "_ → A", id: 32, vec: [0.3, 0.8, -0.2, -0.4] },
            { text: "A → I", id: 65, vec: [0.9, -0.1, 0.6, 0.3] }
          ],
          highlight: [0, 6]
        }
      },
      {
        title: "The Complete Tiny Decoder Blueprint",
        caption: "Follow the tensor shapes from bottom to top: (B, T) token IDs expand to (B, T, C) vectors, pass through N causal blocks, and project to (B, T, V) logits.",
        narration: "Here is the entire tiny decoder in one glance. Integer batch x of shape B by T looks up token and position embeddings, producing vectors of shape B by T by C. Those vectors flow through N stacked causal Transformer blocks — each applying Pre-LayerNorm, Masked Multi-Head Self-Attention with a residual skip, and Pre-LayerNorm plus an MLP with a second residual skip. Finally, a Final LayerNorm and Linear LM Head project each position to V vocabulary logits for cross-entropy loss against y.",
        visual: {
          type: "svg",
          markup: `<svg viewBox="0 0 640 220" width="100%" height="100%" role="img" aria-label="Complete tiny decoder architecture tensor flow">
            <rect x="18" y="84" width="94" height="52" rx="10" fill="#182430" stroke="#38bdf8" stroke-width="1.8"/>
            <text x="65" y="106" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Input x</text>
            <text x="65" y="124" text-anchor="middle" fill="#cbd5e1" font-size="10">(B, T)</text>

            <path d="M 112 110 L 138 110" stroke="#38bdf8" stroke-width="2" class="v-dash"/>

            <rect x="140" y="74" width="110" height="72" rx="10" fill="#182430" stroke="#a78bfa" stroke-width="1.8"/>
            <text x="195" y="99" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">Tok + Pos Emb</text>
            <text x="195" y="117" text-anchor="middle" fill="#f8fafc" font-size="10.5">(B, T, C)</text>
            <text x="195" y="134" text-anchor="middle" fill="#94a3b8" font-size="9.5">Residual stream</text>

            <path d="M 250 110 L 276 110" stroke="#a78bfa" stroke-width="2" class="v-dash"/>

            <rect x="278" y="24" width="186" height="172" rx="14" fill="#0a0f15" stroke="#4ade80" stroke-width="2" class="v-pulse"/>
            <text x="371" y="45" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="700">N × Causal Block</text>

            <rect x="294" y="56" width="154" height="52" rx="8" fill="#182430" stroke="#38bdf8" stroke-width="1.2"/>
            <text x="371" y="76" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="700">LN → Masked MHA</text>
            <text x="371" y="94" text-anchor="middle" fill="#38bdf8" font-size="9.5">+ Residual skip (causal)</text>

            <rect x="294" y="122" width="154" height="52" rx="8" fill="#182430" stroke="#fbbf24" stroke-width="1.2"/>
            <text x="371" y="142" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="700">LN → SwiGLU / MLP</text>
            <text x="371" y="160" text-anchor="middle" fill="#fbbf24" font-size="9.5">+ Residual skip (4× C)</text>

            <path d="M 464 110 L 490 110" stroke="#4ade80" stroke-width="2" class="v-dash"/>

            <rect x="492" y="64" width="130" height="92" rx="10" fill="#182430" stroke="#fb7185" stroke-width="1.8" class="v-float"/>
            <text x="557" y="88" text-anchor="middle" fill="#fb7185" font-size="11.5" font-weight="700">LN → LM Head</text>
            <text x="557" y="108" text-anchor="middle" fill="#f8fafc" font-size="10.5">Logits (B, T, V)</text>
            <text x="557" y="128" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Cross-Entropy vs y</text>
            <text x="557" y="144" text-anchor="middle" fill="#4ade80" font-size="9.5">or Sample next tok</text>
          </svg>`
        }
      },
      {
        title: "Cross-Entropy Loss & The Built-In Sanity Check",
        caption: "Before training a single step, a healthy byte-level decoder with V = 256 must start at loss ≈ ln(256) ≈ 5.55. If it doesn't, check your initialization or mask!",
        narration: "How do you know your tiny decoder code has no silent bug before wasting an hour training? Check step-zero cross-entropy loss! We average negative log softmax probability of the true target token y across all B times T positions. When weights are initialized randomly, every token in a 256-byte vocabulary gets roughly equal probability 1 over 256. Therefore, initial loss MUST start right around negative natural log of 1 over 256 — which is 5.55. If step zero prints 12.0 or 0.4, stop immediately and inspect your code.",
        formula: "\\mathcal{L} = -\\frac{1}{B \\cdot T} \\sum_{b=1}^{B} \\sum_{t=1}^{T} \\log \\operatorname{softmax}(Z_{b,t})_{y_{b,t}}",
        formulaNote: "Z_{b,t} = logit vector of length V at batch b, step t; y_{b,t} = ground-truth next token ID. Sanity check at init: V = 256 bytes → L_0 ≈ ln(256) ≈ 5.55.",
        visual: {
          type: "matrix",
          left: {
            label: "Logits Z (T=3, V=4)",
            shape: "before softmax",
            rows: [
              ["0.1", "2.4", "-0.3", "0.2"],
              ["-0.2", "0.4", "0.1", "2.1"],
              ["2.6", "0.0", "-0.5", "0.3"]
            ]
          },
          op: "vs y =",
          right: {
            label: "Targets y",
            shape: "(T=3)",
            rows: [
              ["idx 1"],
              ["idx 3"],
              ["idx 0"]
            ]
          },
          result: {
            label: "Loss",
            shape: "scalar",
            rows: [
              ["0.29"]
            ]
          }
        }
      },
      {
        title: "The Training, Checkpointing & Sampling Loop",
        caption: "Four clean phases turn random weights into a working text generator: sanity-check init, AdamW updates, validation checkpointing, and autoregressive sampling.",
        narration: "Now watch the complete runtime loop in action. At step 0, verify initial loss equals natural log of V. During steps 1 to 500, each iteration runs forward, computes cross-entropy, calls loss.backward, clips gradient norms to 1.0, and steps AdamW with cosine learning-rate decay. Every 100 steps, evaluate validation loss with torch.no_grad and save best.pt whenever validation improves. Finally, load best.pt, feed a seed prompt, divide the last-position logits by temperature T, sample one token, append it, and repeat!",
        visual: {
          type: "timeline",
          steps: [
            { time: "Step 0", label: "Init Sanity Check", status: "gate", detail: "Verify L_0 ≈ ln(V) (e.g. 5.55 for 256 bytes) before training" },
            { time: "1–500", label: "AdamW Training Loop", status: "active", detail: "forward(x, y) → loss.backward() → clip_grad_norm_(1.0) → optimizer.step()" },
            { time: "Every 100", label: "Val Eval + Checkpointing", status: "ok", detail: "Save best.pt only when held-out validation loss improves" },
            { time: "Generate", label: "Autoregressive Sampling", status: "ok", detail: "Loop: logits[:, -1] / T → top-p softmax → sample → concat to context" }
          ]
        }
      },
      {
        title: "From 180 Lines to Frontier Models — Guard Against Leakage",
        caption: "Modern models like Qwen 0.6B and Llama scale this exact loop with BPE, RoPE, GQA, and KV caching — and the #1 workshop bug is future-token leakage.",
        narration: "Step back and appreciate what you just mastered: every frontier LLM — from Qwen 0.6B on your iPhone to massive cloud models — runs this exact tiny decoder loop, upgraded with BPE tokenizers, RoPE, RMSNorm, SwiGLU, Grouped-Query Attention, and KV caching. When you run the workshop, test one classic failure mode first: future-token leakage. If you forget the upper-triangular negative-infinity causal mask, training loss will plummet to 0.01 in seconds because each token peeks at the answer, yet autoregressive generation will output complete nonsense.",
        visual: {
          type: "spotlight",
          icon: "⚡",
          headline: "Same Core Loop — From 180 Lines to Production LLMs",
          metrics: [
            { value: "~180", label: "Lines of Readable Code", color: "#4ade80" },
            { value: "ln(V)", label: "Step-0 Loss Check", color: "#38bdf8" },
            { value: "−∞", label: "Upper-Tri Causal Mask", color: "#fbbf24" }
          ],
          chips: ["Test: Future-Token Leakage", "Inspect (B, T, C) Shapes", "Save Best Val Checkpoint"]
        }
      }
    ]
  }
]);
