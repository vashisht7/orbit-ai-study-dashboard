window.WATCH_EPISODES = (window.WATCH_EPISODES || []).concat([
  /* =========================================================================
   * BONUS 31 — Quantization Deep Dive: FP16, INT8, NF4, AWQ & FP8
   * ========================================================================= */
  {
    id: "31",
    orbitLesson: null,
    part: "Bonus · Local AI",
    badge: "Bonus 31",
    accent: "#38bdf8",
    duration: "~4 min",
    title: "Quantization Deep Dive: FP16, INT8, NF4, AWQ & FP8",
    summary: "How neural weights shrink 4× from FP16 to 4-bit integers and NF4 quantiles without breaking intelligence, and why AWQ protects the 1% salient activation channels.",
    scenes: [
      {
        title: "The Memory Wall: Why FP16 Wastes Precious Bits",
        caption: "A 7-billion-parameter model in 16-bit floats eats 14 GB before a single token is generated — yet most of those mantissa bits store tiny noise.",
        narration: "Suppose you want to run a sharp 7-billion-parameter language model on a 16-gigabyte laptop. In standard 16-bit floating point, each weight takes 2 bytes, so the weights alone consume 14 gigabytes. Add the operating system, your browser, and the KV cache, and the machine immediately starts swapping to disk. Now ask a first-principles question: do neural network weights actually need 16 bits of scientific-notation precision? When you inspect trained transformer weights, they cluster tightly in a smooth bell curve around zero. Those 10 mantissa bits spend most of their storage budget recording microscopic sixth-decimal-place jitter that barely changes the final token probabilities.",
        visual: {
          type: "compare",
          left: {
            title: "FP16 (16-bit Float)",
            badge: "Baseline",
            color: "#fb7185",
            points: [
              "7B model = 14.0 GB just for static weights",
              "1 sign + 5 exponent + 10 mantissa bits",
              "Huge dynamic range (±65,504) wasted on [-1, +1] weights",
              "14 GB read from RAM per generated token → slow decode"
            ]
          },
          right: {
            title: "4-Bit Quantized (INT4 / NF4)",
            badge: "4× Smaller",
            color: "#38bdf8",
            points: [
              "7B model = ~3.9 GB (fits comfortably in 16 GB RAM)",
              "Only 16 discrete levels per weight + tiny group scale",
              "~3.5× faster single-user decode (less data moved)",
              "Retains >98% of FP16 reasoning & coding quality"
            ]
          }
        }
      },
      {
        title: "First Principles: Snapping Floats to a Grid (Uniform vs NF4)",
        caption: "Quantization replaces continuous floats with a tiny ruler of discrete buckets. NF4 places more buckets near zero where bell-curve weights actually live.",
        narration: "Think of quantization like trading a laser micrometer for a compact 16-tick ruler. In 4-bit integer quantization, we slice the weight range into 16 evenly spaced buckets and store a 4-bit index for each weight, plus one shared scale factor for every group of 64 weights. Because the scale is shared across 64 numbers, its overhead is tiny — only a quarter bit per weight! NormalFloat 4, or NF4, goes one step further: since neural weights follow a Gaussian bell curve with most values crowded near zero, NF4 spaces its 16 ticks unevenly along the normal quantiles — tightly packed near zero, wider in the tails — so every bucket carries equal information.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 220" role="img" aria-label="FP16 to 4-bit grid and NF4 quantile spacing">
            <rect x="14" y="14" width="612" height="192" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="32" y="38" fill="#94a3b8" font-size="11.5" font-weight="700">FP16 WEIGHT (16 BITS)</text>
            <rect x="32" y="48" width="28" height="24" rx="4" fill="#fb7185" fill-opacity="0.25" stroke="#fb7185"/>
            <text x="46" y="64" text-anchor="middle" fill="#fb7185" font-size="10.5" font-family="ui-monospace,monospace">S</text>
            <rect x="64" y="48" width="90" height="24" rx="4" fill="#fbbf24" fill-opacity="0.22" stroke="#fbbf24"/>
            <text x="109" y="64" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-family="ui-monospace,monospace">Exp (5b)</text>
            <rect x="158" y="48" width="180" height="24" rx="4" fill="#38bdf8" fill-opacity="0.16" stroke="#38bdf8"/>
            <text x="248" y="64" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-family="ui-monospace,monospace">Mantissa (10b — mostly noise)</text>

            <path class="v-dash" d="M 350 60 L 420 60" stroke="#4ade80" stroke-width="2.2" stroke-dasharray="6 4" fill="none"/>
            <text x="385" y="52" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">÷ scale s</text>

            <rect x="430" y="42" width="176" height="36" rx="8" fill="#182430" stroke="#4ade80" stroke-width="1.6"/>
            <text x="518" y="58" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="700">4-bit Code (0..15)</text>
            <text x="518" y="72" text-anchor="middle" fill="#94a3b8" font-size="9.5">+ 1 FP16 scale / 64 weights</text>

            <text x="32" y="108" fill="#cbd5e1" font-size="11" font-weight="700">Uniform INT4 (equal spacing — wastes ticks in empty tails)</text>
            <line x1="40" y1="126" x2="600" y2="126" stroke="#475569" stroke-width="2"/>
            <g fill="#fbbf24">
              <circle cx="48" cy="126" r="4"/><circle cx="103" cy="126" r="4"/><circle cx="158" cy="126" r="4"/>
              <circle cx="213" cy="126" r="4"/><circle cx="268" cy="126" r="4"/><circle cx="323" cy="126" r="4"/>
              <circle cx="378" cy="126" r="4"/><circle cx="433" cy="126" r="4"/><circle cx="488" cy="126" r="4"/>
              <circle cx="543" cy="126" r="4"/><circle cx="592" cy="126" r="4"/>
            </g>

            <text x="32" y="156" fill="#38bdf8" font-size="11" font-weight="700">NF4 (NormalFloat4 — dense ticks where Gaussian weights cluster)</text>
            <path d="M 48 188 C 160 188 230 144 320 144 C 410 144 480 188 592 188" fill="none" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="2"/>
            <line x1="40" y1="188" x2="600" y2="188" stroke="#38bdf8" stroke-width="2"/>
            <g class="v-pulse" fill="#4ade80">
              <circle cx="56" cy="188" r="4"/><circle cx="150" cy="188" r="4"/><circle cx="215" cy="188" r="4"/>
              <circle cx="258" cy="188" r="4"/><circle cx="290" cy="188" r="4"/><circle cx="320" cy="188" r="4.5"/>
              <circle cx="350" cy="188" r="4"/><circle cx="382" cy="188" r="4"/><circle cx="425" cy="188" r="4"/>
              <circle cx="490" cy="188" r="4"/><circle cx="584" cy="188" r="4"/>
            </g>
          </svg>`
        }
      },
      {
        title: "Worked Trace: Group-64 Symmetric Quantization Step-by-Step",
        caption: "Divide each weight by the group scale s, round to a 4-bit integer in [-7, +7], and multiply back by s during matrix multiplication.",
        narration: "Let's trace real numbers through symmetric 4-bit quantization. Take a tiny group of four FP16 weights: minus 0.84, minus 0.12, plus 0.36, and plus 0.96. First, find the largest magnitude in the group: 0.96. Because signed 4-bit integers run from minus 7 to plus 7, our scale factor s is 0.96 divided by 7, which is 0.137. Next, divide every weight by 0.137 and round to the nearest integer: we get minus 6, minus 1, plus 3, and plus 7. Those four tiny integers are all we store in RAM! At inference time, the GPU dequantizes on the fly by multiplying by 0.137, recovering minus 0.82, minus 0.14, plus 0.41, and plus 0.96 — an average error of just 0.02.",
        visual: {
          type: "matrix",
          left: {
            label: "FP16 Group W",
            shape: "s = 0.96/7 = 0.137",
            rows: [
              ["-0.84", "-0.12"],
              ["+0.36", "+0.96"]
            ]
          },
          op: "round(W/s) →",
          right: {
            label: "Stored INT4 q",
            shape: "4 bits/wt",
            rows: [
              ["-6", "-1"],
              ["+3", "+7"]
            ]
          },
          result: {
            label: "Dequantized s·q",
            shape: "avg err ~0.02",
            rows: [
              ["-0.82", "-0.14"],
              ["+0.41", "+0.96"]
            ]
          }
        }
      },
      {
        title: "The Math & AWQ: Protecting the 1% Salient Channels",
        caption: "Not all weights matter equally. AWQ inspects real activations and scales up the 1% high-activation channels before rounding so they never get crushed.",
        narration: "Here is the core quantization formula, and why naive rounding fails on huge LLMs. For a weight group W_g quantized to b bits, the scale s is max absolute weight divided by 2 to the b minus 1, minus 1. We store q equals round of w over s, and reconstruct w-hat as s times q. Now suppose one weight column multiplies an activation channel whose value is 100 times larger than every other channel! Even a tiny 0.02 rounding error in that weight gets amplified by 100, wrecking the output. Activation-Aware Weight Quantization — AWQ — solves this brilliantly without mixed precision: it finds the top 1% salient channels from calibration activations, multiplies those weight columns by a boost factor before rounding so they get finer grid resolution, and divides the corresponding activations by the same factor so the math stays identical.",
        formula: "q = \\text{round}\\!\\left(\\frac{w}{s}\\right), \\quad \\hat{w} = s \\cdot q, \\quad s = \\frac{\\max(|W_g|)}{2^{b-1}-1}",
        formulaNote: "w = original FP16 weight · s = group scale factor · b = bit-width (4 for INT4, 8 for INT8) · q = stored integer · ŵ = reconstructed weight. Example: max(|W_g|) = 0.96, b = 4 → s = 0.96 / 7 = 0.137; w = 0.36 → q = round(2.62) = 3 → ŵ = 0.411.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 210" role="img" aria-label="AWQ protecting 1 percent salient activation channels">
            <rect x="14" y="14" width="612" height="182" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="32" y="38" fill="#94a3b8" font-size="11" font-weight="700">INPUT ACTIVATION CHANNELS (X)</text>
            <g transform="translate(36, 130)">
              <rect x="0" y="-22" width="22" height="22" rx="3" fill="#334155"/>
              <rect x="30" y="-18" width="22" height="18" rx="3" fill="#334155"/>
              <rect x="60" y="-76" width="24" height="76" rx="4" fill="#fbbf24" class="v-pulse"/>
              <text x="72" y="-82" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">1% Salient!</text>
              <rect x="92" y="-26" width="22" height="26" rx="3" fill="#334155"/>
              <rect x="122" y="-15" width="22" height="15" rx="3" fill="#334155"/>
              <rect x="152" y="-24" width="22" height="24" rx="3" fill="#334155"/>
              <line x1="-6" y1="2" x2="184" y2="2" stroke="#475569"/>
              <text x="90" y="20" text-anchor="middle" fill="#94a3b8" font-size="10.5">Channel 3 is 100× larger</text>
            </g>

            <path class="v-dash" d="M 235 102 L 310 102" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="6 4" fill="none"/>
            <text x="272" y="92" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">AWQ scale</text>

            <rect x="322" y="42" width="286" height="132" rx="10" fill="#182430" stroke="#38bdf8" stroke-opacity="0.6"/>
            <text x="465" y="64" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">Equivalent Math, Lower Rounding Error</text>
            <text x="465" y="88" text-anchor="middle" fill="#fbbf24" font-size="12" font-family="ui-monospace,monospace">(w · α) × (x / α) = w · x</text>
            <text x="465" y="114" text-anchor="middle" fill="#4ade80" font-size="11">• Boost salient weights by α before 4-bit round</text>
            <text x="465" y="134" text-anchor="middle" fill="#38bdf8" font-size="11">• Keeps uniform INT4 hardware kernels fast</text>
            <text x="465" y="154" text-anchor="middle" fill="#cbd5e1" font-size="11">• No slow FP16 outlier fallback path needed</text>
          </svg>`
        }
      },
      {
        title: "Turn the Knob: Drag Precision Bits & Watch VRAM Shrink",
        caption: "Slide between 4-bit, 8-bit, and 16-bit precision to see how quantization unlocks 8B–14B models on consumer laptops and 70B models on a single workstation.",
        narration: "Drag the precision slider to feel the memory difference directly. At 16 bits, a 70-billion-parameter model demands 140 gigabytes of RAM — requiring two expensive 80-gigabyte data-center GPUs just to load. Drop to FP8 or INT8 and it halves to 70 gigabytes. Drop to 4-bit group-64 quantization and a 70B model shrinks to 35 gigabytes, while a 14B model drops from 28 gigabytes down to just 7 gigabytes — easily fitting on a single MacBook Pro with plenty of headroom left for long-context KV cache.",
        visual: {
          type: "bars",
          title: "Static Model Weight Memory Across Bit-Widths",
          items: [
            { label: "Qwen-3B", value: 1.5, paramsB: 3, color: "#4ade80" },
            { label: "Llama-8B", value: 4.0, paramsB: 8, color: "#38bdf8" },
            { label: "Qwen-14B", value: 7.0, paramsB: 14, color: "#fbbf24" },
            { label: "Llama-70B", value: 35.0, paramsB: 70, color: "#a78bfa" }
          ],
          interactive: {
            label: "Weight Precision (bits)",
            min: 4,
            max: 16,
            step: 4,
            value: 4,
            suffix: "-bit",
            mode: "quant_gb"
          }
        }
      },
      {
        title: "Production Impact & Failure Mode to Test",
        caption: "4-bit MLX powers local NoteEchoes inference, while FP8 (E4M3) doubles H100 serving throughput. Always test strict JSON and math regressions below 4 bits.",
        narration: "In production AI engineering, quantization is not a hack — it is the default deployment layer. On Apple Silicon, NoteEchoes runs 4-bit group-64 MLX models locally in around 4.5 gigabytes with near-FP16 fidelity. On NVIDIA H100 and Blackwell clusters, FP8 — specifically E4M3 format — keeps floating-point exponent range while halving memory and activating 2× faster FP8 Tensor Cores. The boundary to always test: pushing below 4 bits, like 2-bit or 3-bit, or quantizing small 1B to 3B models aggressively. Always run an eval suite on strict JSON schemas, multi-step arithmetic, and code syntax before shipping a new quant!",
        visual: {
          type: "spotlight",
          icon: "⚖️",
          headline: "4-Bit Local MLX & FP8 Cloud Tensor Cores",
          metrics: [
            { value: "4×", label: "Memory reduction (FP16 → 4-bit)", color: "#38bdf8" },
            { value: "1%", label: "Salient channels protected by AWQ", color: "#fbbf24" },
            { value: "E4M3", label: "H100 FP8 inference format", color: "#4ade80" }
          ],
          chips: [
            "MLX group-64 affine 4-bit",
            "QLoRA uses NF4 + FP16 LoRA",
            "Test failure: JSON/code drift < 4-bit"
          ]
        }
      }
    ]
  },

  /* =========================================================================
   * BONUS 32 — On-Device AI & Apple Silicon Unified Memory (UMA)
   * ========================================================================= */
  {
    id: "32",
    orbitLesson: null,
    part: "Bonus · Local AI",
    badge: "Bonus 32",
    accent: "#4ade80",
    duration: "~4 min",
    title: "On-Device AI & Apple Silicon Unified Memory (UMA)",
    summary: "Why discrete cloud GPUs pay a PCIe copy toll while Apple Silicon shares zero-copy Unified RAM, why single-user decode is bandwidth-bound, and how heterogeneous compute splits Whisper and Qwen.",
    scenes: [
      {
        title: "The PCIe Toll Booth: Why Discrete GPUs Split Memory",
        caption: "Traditional PCs keep CPU RAM and GPU VRAM in separate islands connected by a narrow PCIe bridge — forcing slow copies and hard 8–24 GB VRAM ceilings.",
        narration: "To understand why Apple Silicon changed local AI overnight, look at how a classic PC or cloud server is wired. The CPU sits next to a large pool of system RAM, say 64 gigabytes. The discrete GPU sits across a PCIe slot with its own smaller, expensive VRAM, maybe 12 or 24 gigabytes. Every tensor handed between CPU and GPU has to be serialized and copied across that PCIe bridge at roughly 32 gigabytes per second. Worse, if a quantized 32B model needs 20 gigabytes plus KV cache, and your GPU only has 16 gigabytes of VRAM, you hit an instant Out-Of-Memory wall even while 50 gigabytes of CPU RAM sit completely empty.",
        visual: {
          type: "compare",
          left: {
            title: "Discrete CPU + GPU",
            badge: "Split Pools",
            color: "#fb7185",
            points: [
              "Separate CPU RAM & GPU VRAM pools",
              "PCIe Gen4 copy toll (~32 GB/s bottleneck)",
              "Duplicate buffers needed for CPU ↔ GPU handoff",
              "Hard VRAM cap (8–24 GB on consumer cards)"
            ]
          },
          right: {
            title: "Apple Silicon UMA",
            badge: "Zero-Copy",
            color: "#4ade80",
            points: [
              "Single Unified RAM pool (16–128+ GB)",
              "CPU, GPU, and ANE share exact same pointers",
              "100 to 800 GB/s direct on-package memory fabric",
              "Huge 32B–70B 4-bit models fit in laptop memory"
            ]
          }
        }
      },
      {
        title: "First Principles: Zero-Copy Unified Memory Architecture",
        caption: "On Apple Silicon, the CPU, GPU, and Neural Engine sit on one die wired directly to Unified LPDDR5X RAM — passing pointers instead of copying gigabytes.",
        narration: "Apple Silicon removes the bridge altogether. The CPU cores, GPU cores, and Apple Neural Engine — the ANE — are fabricated on the same System-on-a-Chip die and wired through an ultra-wide memory bus to a single pool of Unified RAM. When the CPU decodes audio frames, the ANE runs Whisper transcription, and the MLX GPU summarizes the transcript with Qwen, not a single byte is copied over PCIe. One processor simply hands a memory pointer to the next. That zero-copy design is why frameworks like MLX can seamlessly mix CPU preprocessing and GPU matrix math without stall penalties.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 220" role="img" aria-label="Apple Silicon Unified Memory Architecture">
            <rect x="14" y="14" width="612" height="192" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <rect x="34" y="28" width="160" height="58" rx="10" fill="#182430" stroke="#38bdf8" stroke-width="1.6"/>
            <text x="114" y="53" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="700">CPU Cores</text>
            <text x="114" y="71" text-anchor="middle" fill="#94a3b8" font-size="10.5">Tokenize · UI · I/O</text>

            <rect x="240" y="28" width="160" height="58" rx="10" fill="#182430" stroke="#4ade80" stroke-width="1.8"/>
            <text x="320" y="53" text-anchor="middle" fill="#4ade80" font-size="13" font-weight="700">GPU (MLX)</text>
            <text x="320" y="71" text-anchor="middle" fill="#94a3b8" font-size="10.5">Qwen 4-bit · MatMul</text>

            <rect x="446" y="28" width="160" height="58" rx="10" fill="#182430" stroke="#a78bfa" stroke-width="1.6"/>
            <text x="526" y="53" text-anchor="middle" fill="#a78bfa" font-size="13" font-weight="700">Neural Engine</text>
            <text x="526" y="71" text-anchor="middle" fill="#94a3b8" font-size="10.5">Whisper ASR · 1.5W</text>

            <path class="v-dash" d="M 114 86 L 114 134" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="6 4"/>
            <path class="v-dash" d="M 320 86 L 320 134" stroke="#4ade80" stroke-width="3.5" stroke-dasharray="6 4"/>
            <path class="v-dash" d="M 526 86 L 526 134" stroke="#a78bfa" stroke-width="2.5" stroke-dasharray="6 4"/>
            <text x="320" y="116" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">Zero-Copy Unified Fabric (273–546 GB/s)</text>

            <rect x="34" y="136" width="572" height="54" rx="10" fill="#12212c" stroke="#4ade80" stroke-opacity="0.7" stroke-width="1.6"/>
            <text x="320" y="159" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">Unified Memory Pool (Shared LPDDR5X)</text>
            <text x="320" y="178" text-anchor="middle" fill="#94a3b8" font-size="11">Audio Buffers  |  Qwen-4bit Weights (4.5 GB)  |  KV Cache  |  macOS</text>
          </svg>`
        }
      },
      {
        title: "Worked Trace: Why Single-User Decode (B = 1) Is Memory-Bound",
        caption: "Generating one token reads the ENTIRE model from RAM just to perform one matrix-vector multiply. The GPU ALUs sit mostly idle waiting on bytes.",
        narration: "Here is the most important hardware insight in local LLM engineering. During autoregressive decoding for a single user — batch size 1 — generating just ONE new token requires multiplying a tiny 1-token activation vector against every weight matrix in the model. That means the GPU must stream all 4.5 gigabytes of 4-bit weights from Unified RAM into its registers, do a handful of multiply-adds in microseconds, emit one token, and then stream all 4.5 gigabytes AGAIN for the next token! Because arithmetic intensity is tiny at batch size 1, the GPU compute cores are starved. Memory bandwidth — not TFLOPS — sets your tokens per second.",
        visual: {
          type: "flow",
          nodes: [
            { icon: "💾", label: "Stream 4.5 GB", sub: "All 4-bit weights", color: "#fbbf24" },
            { icon: "✖️", label: "MatVec (B=1)", sub: "ALUs finish fast", color: "#38bdf8" },
            { icon: "🎯", label: "Sample 1 Token", sub: "Append to KV", color: "#4ade80" },
            { icon: "🔁", label: "Repeat", sub: "Re-read 4.5 GB!", color: "#fb7185" }
          ],
          packet: "Bottleneck = Memory Bus (GB/s), NOT GPU Compute (TFLOPS)"
        }
      },
      {
        title: "The Bandwidth Law: Predicting Tokens/Sec on Any Chip",
        caption: "Single-user decode speed is simply effective memory bandwidth divided by active model bytes — which explains why 4-bit quantization speeds up decode ~3.5×.",
        narration: "This gives us a remarkably accurate back-of-the-envelope law for local AI performance: tokens per second is approximately memory bandwidth in gigabytes per second divided by the active model size in gigabytes, multiplied by an efficiency factor of around 75 to 85 percent. Plug in real numbers! On an M4 Pro with 273 gigabytes per second of bandwidth running a 4.5-gigabyte 4-bit Qwen-7B model, theoretical peak is 273 divided by 4.5, about 60 tokens per second, giving ~48 tokens per second in practice. Switch that exact same chip to FP16 — 14 gigabytes — and speed plunges to ~16 tokens per second. Same math, same chip, 3× more bytes hauled across the bus!",
        formula: "\\text{tok/s} \\approx \\eta \\cdot \\frac{\\text{Bandwidth (GB/s)}}{\\text{Model Bytes (GB)} + \\text{KV Bytes (GB)}}",
        formulaNote: "η ≈ 0.75–0.85 bus efficiency · Bandwidth = Unified RAM speed (M2 Air: 100 GB/s, M4 Pro: 273 GB/s, M4 Max: 546 GB/s) · Model Bytes = active weights read per token. Example: 0.8 × 273 / 4.5 ≈ 48 tok/s.",
        visual: {
          type: "bars",
          title: "Estimated Qwen-7B Decode Speed (Batch = 1)",
          unit: " tok/s",
          max: 110,
          items: [
            { label: "M4 Max · 4-bit", value: 96, color: "#4ade80", note: "~96 tok/s (546 GB/s)" },
            { label: "M4 Pro · 4-bit", value: 48, color: "#38bdf8", note: "~48 tok/s (273 GB/s)" },
            { label: "M2 Air · 4-bit", value: 18, color: "#fbbf24", note: "~18 tok/s (100 GB/s)" },
            { label: "M4 Pro · FP16", value: 16, color: "#fb7185", note: "~16 tok/s (14 GB read)" }
          ]
        }
      },
      {
        title: "Heterogeneous Compute: Splitting Whisper (ANE) & Qwen (GPU)",
        caption: "Apple Silicon lets you run specialized silicon in parallel: Whisper audio transcription on the ultra-low-power Neural Engine while MLX GPU runs the LLM.",
        narration: "Unified Memory unlocks a second superpower: heterogeneous compute. Instead of cramming every model onto one processor, an app like NoteEchoes splits the pipeline across specialized accelerators on the same chip. Live microphone audio is transcribed continuously by Whisper compiled for CoreML on the Apple Neural Engine, sipping barely 1.5 watts so your battery lasts all day. Simultaneously, when you ask for meeting action items or semantic notes, the MLX GPU wakes up and reads the transcript directly from Unified RAM to run Qwen 4-bit at 50 tokens per second — zero contention, zero cloud round-trips, and total privacy.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 215" role="img" aria-label="Heterogeneous compute pipeline splitting Whisper on ANE and Qwen on MLX GPU">
            <rect x="14" y="14" width="612" height="187" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <rect x="28" y="80" width="94" height="54" rx="10" fill="#182430" stroke="#fbbf24"/>
            <text x="75" y="103" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Mic Audio</text>
            <text x="75" y="121" text-anchor="middle" fill="#94a3b8" font-size="10">16 kHz PCM</text>

            <path class="v-dash" d="M 122 98 C 155 98 155 58 192 58" stroke="#a78bfa" stroke-width="2.2" stroke-dasharray="5 4" fill="none"/>
            <rect x="194" y="30" width="186" height="56" rx="10" fill="#182430" stroke="#a78bfa" stroke-width="1.8"/>
            <text x="287" y="54" text-anchor="middle" fill="#a78bfa" font-size="12.5" font-weight="700">ANE · Whisper CoreML</text>
            <text x="287" y="72" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Always-on ASR · ~1.5W</text>

            <path class="v-dash" d="M 380 58 C 415 58 415 106 446 106" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="5 4" fill="none"/>
            <rect x="448" y="76" width="160" height="62" rx="10" fill="#12212c" stroke="#38bdf8" stroke-width="1.6"/>
            <text x="528" y="102" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Unified RAM</text>
            <text x="528" y="120" text-anchor="middle" fill="#94a3b8" font-size="10.5">Zero-Copy Transcript</text>

            <path class="v-dash" d="M 448 124 C 415 124 415 156 382 156" stroke="#4ade80" stroke-width="2.2" stroke-dasharray="5 4" fill="none"/>
            <rect x="194" y="128" width="186" height="56" rx="10" fill="#182430" stroke="#4ade80" stroke-width="1.8"/>
            <text x="287" y="152" text-anchor="middle" fill="#4ade80" font-size="12.5" font-weight="700">MLX GPU · Qwen-4bit</text>
            <text x="287" y="170" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Summaries & Notes · 50 tok/s</text>
          </svg>`
        }
      },
      {
        title: "Production Impact & Failure Mode to Test",
        caption: "On-device UMA enables private, zero-cost, offline AI. Watch out for the ~75% wired-RAM cliff where macOS swap thrashing destroys decode speed.",
        narration: "For consumer and privacy-first AI products like NoteEchoes, Apple Silicon UMA eliminates cloud API bills, network latency, and data-privacy concerns in one stroke. But there is a sharp operational boundary you must test: macOS caps how much Unified RAM the GPU can wire down — roughly 75 percent of total RAM by default. If your 4-bit model plus a growing 32K KV cache plus background apps cross that threshold, macOS starts paging tensors to the SSD. Because an SSD is 50 times slower than LPDDR5X, throughput instantly collapses from 50 tokens per second to 2 tokens per second. Always profile peak resident memory at max context length!",
        visual: {
          type: "spotlight",
          icon: "🍏",
          headline: "Private Zero-Copy Local AI on Apple Silicon",
          metrics: [
            { value: "0 ms", label: "PCIe copy overhead (UMA)", color: "#4ade80" },
            { value: "$0", label: "Per-token cloud API cost", color: "#38bdf8" },
            { value: "~75%", label: "Safe wired GPU RAM ceiling", color: "#fbbf24" }
          ],
          chips: [
            "MLX lazy graph execution",
            "Whisper on ANE + LLM on GPU",
            "Test failure: SSD swap cliff at long ctx"
          ]
        }
      }
    ]
  },

  /* =========================================================================
   * BONUS 33 — vLLM, PagedAttention & Continuous Batching
   * ========================================================================= */
  {
    id: "33",
    orbitLesson: null,
    part: "Bonus · Serving",
    badge: "Bonus 33",
    accent: "#fbbf24",
    duration: "~4 min",
    title: "vLLM, PagedAttention & Continuous Batching",
    summary: "How OS-style virtual memory paging eliminates 60–80% KV cache fragmentation, how iteration-level continuous batching kills idle GPU slots, and why Chunked Prefill keeps latency smooth.",
    scenes: [
      {
        title: "The 70% VRAM Waste Problem in Naive LLM Serving",
        caption: "Because you don't know how long an answer will be, static KV buffers pre-allocate max_seq_len contiguous VRAM per user — leaving 60–80% empty.",
        narration: "Imagine running an enterprise LLM server on an 80-gigabyte H100 GPU. Once the model weights take 30 gigabytes, you have 50 gigabytes left for the KV cache of concurrent users. How did early serving engines manage it? Because an answer might be 50 tokens or 4,096 tokens, they pre-allocated a giant contiguous 4,096-token KV buffer for EVERY incoming request. If User A stops after 180 tokens and User B stops after 420 tokens, over 80 percent of your reserved GPU memory sits completely empty — and nobody else can use it! That internal and external fragmentation throttles your batch size to a fraction of what the GPU can actually handle.",
        visual: {
          type: "memory",
          title: "Static Contiguous KV Cache Allocation (Severe Fragmentation)",
          usedLabel: "Only ~24% actually holds tokens",
          totalLabel: "50 GB KV Pool",
          blocks: [
            { label: "Req A: Used", size: "180 tok", color: "#4ade80", tag: "Active" },
            { label: "Req A: Wasted", size: "3,916 empty", color: "#fb7185", tag: "Reserved!" },
            { label: "Req B: Used", size: "420 tok", color: "#38bdf8", tag: "Active" },
            { label: "Req B: Wasted", size: "3,676 empty", color: "#fb7185", tag: "Reserved!" },
            { label: "Req C: Blocked", size: "OOM Queue", color: "#fbbf24", tag: "Waiting" }
          ],
          arrows: ["60–80% VRAM wasted on unused pre-allocated slots"]
        }
      },
      {
        title: "First Principles: PagedAttention Borrows OS Virtual Memory",
        caption: "PagedAttention splits KV cache into fixed 16-token physical blocks mapped by a Block Table — eliminating fragmentation and enabling zero-copy prefix sharing.",
        narration: "vLLM's breakthrough was realizing that operating systems solved this exact problem 50 years ago with virtual memory paging! Instead of demanding one giant contiguous slab per user, PagedAttention chops the KV cache into tiny fixed-size blocks — typically 16 tokens each. A request's logical tokens look contiguous to the attention math, while a lightweight Block Table maps each logical block to ANY free physical block scattered anywhere in GPU VRAM. New blocks are allocated only when the previous 16-token block fills up, cutting memory waste to under 4 percent! Even better: if 50 users share the same system prompt, their Block Tables simply point to the EXACT same physical Prefix Block with Copy-on-Write.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 225" role="img" aria-label="PagedAttention logical KV blocks mapped via block table to physical VRAM">
            <rect x="10" y="10" width="620" height="205" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="26" y="32" fill="#38bdf8" font-size="11" font-weight="700">LOGICAL KV (Req A & B)</text>
            <rect x="26" y="42" width="112" height="28" rx="6" fill="#182430" stroke="#fbbf24" stroke-width="1.6"/>
            <text x="82" y="60" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">A-0 (Sys Prompt)</text>
            <rect x="26" y="76" width="112" height="28" rx="6" fill="#182430" stroke="#38bdf8"/>
            <text x="82" y="94" text-anchor="middle" fill="#38bdf8" font-size="10.5">A-1 (tok 16–31)</text>

            <rect x="26" y="124" width="112" height="28" rx="6" fill="#182430" stroke="#fbbf24" stroke-width="1.6"/>
            <text x="82" y="142" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">B-0 (Sys Prompt)</text>
            <rect x="26" y="158" width="112" height="28" rx="6" fill="#182430" stroke="#4ade80"/>
            <text x="82" y="176" text-anchor="middle" fill="#4ade80" font-size="10.5">B-1 (tok 16–31)</text>

            <rect x="198" y="34" width="150" height="162" rx="10" fill="#121b24" stroke="#475569"/>
            <text x="273" y="54" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">Block Table</text>
            <text x="273" y="78" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-family="ui-monospace,monospace">A-0 ──▶ Phys #2</text>
            <text x="273" y="102" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-family="ui-monospace,monospace">A-1 ──▶ Phys #5</text>
            <text x="273" y="142" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-family="ui-monospace,monospace">B-0 ──▶ Phys #2*</text>
            <text x="273" y="166" text-anchor="middle" fill="#4ade80" font-size="10.5" font-family="ui-monospace,monospace">B-1 ──▶ Phys #0</text>
            <text x="273" y="186" text-anchor="middle" fill="#94a3b8" font-size="9.5">*Shared prefix (ref=2)</text>

            <path class="v-dash" d="M 138 56 L 196 74" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3" fill="none"/>
            <path class="v-dash" d="M 138 90 L 196 98" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4 3" fill="none"/>
            <path class="v-dash" d="M 138 138 L 196 138" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3" fill="none"/>
            <path class="v-dash" d="M 138 172 L 196 162" stroke="#4ade80" stroke-width="1.8" stroke-dasharray="4 3" fill="none"/>

            <text x="415" y="32" fill="#4ade80" font-size="11" font-weight="700">PHYSICAL GPU VRAM POOL</text>
            <g transform="translate(415, 42)" font-family="ui-monospace,monospace" font-size="10.5">
              <rect x="0" y="0" width="94" height="44" rx="7" fill="#182430" stroke="#4ade80" stroke-width="1.6"/>
              <text x="47" y="19" text-anchor="middle" fill="#4ade80" font-weight="700">Phys #0</text>
              <text x="47" y="35" text-anchor="middle" fill="#cbd5e1">B-1 (16t)</text>

              <rect x="104" y="0" width="94" height="44" rx="7" fill="#111922" stroke="#334155" stroke-dasharray="4 3"/>
              <text x="151" y="19" text-anchor="middle" fill="#64748b">Phys #1</text>
              <text x="151" y="35" text-anchor="middle" fill="#64748b">Free</text>

              <rect x="0" y="54" width="94" height="44" rx="7" fill="#2a2210" stroke="#fbbf24" stroke-width="1.8" class="v-pulse"/>
              <text x="47" y="73" text-anchor="middle" fill="#fbbf24" font-weight="700">Phys #2</text>
              <text x="47" y="89" text-anchor="middle" fill="#fde68a">Shared Sys</text>

              <rect x="104" y="54" width="94" height="44" rx="7" fill="#111922" stroke="#334155" stroke-dasharray="4 3"/>
              <text x="151" y="73" text-anchor="middle" fill="#64748b">Phys #3</text>
              <text x="151" y="89" text-anchor="middle" fill="#64748b">Free</text>

              <rect x="0" y="108" width="94" height="44" rx="7" fill="#111922" stroke="#334155" stroke-dasharray="4 3"/>
              <text x="47" y="127" text-anchor="middle" fill="#64748b">Phys #4</text>
              <text x="47" y="143" text-anchor="middle" fill="#64748b">Free</text>

              <rect x="104" y="108" width="94" height="44" rx="7" fill="#182430" stroke="#38bdf8" stroke-width="1.6"/>
              <text x="151" y="127" text-anchor="middle" fill="#38bdf8" font-weight="700">Phys #5</text>
              <text x="151" y="143" text-anchor="middle" fill="#cbd5e1">A-1 (16t)</text>
            </g>

            <path class="v-dash" d="M 348 74 L 413 118" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="5 3" fill="none"/>
            <path class="v-dash" d="M 348 98 L 516 172" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="5 3" fill="none"/>
            <path class="v-dash" d="M 348 162 L 413 64" stroke="#4ade80" stroke-width="1.8" stroke-dasharray="5 3" fill="none"/>
          </svg>`
        }
      },
      {
        title: "Worked Trace: Iteration-Level Continuous Batching",
        caption: "Instead of waiting for the slowest request in a batch to finish, continuous batching swaps in a new request on the very next decode step after <EOS>.",
        narration: "Memory paging fixes VRAM, while Continuous Batching fixes GPU compute utilization. In old static batching, if you group 4 requests together and Request 1 finishes in 20 tokens while Request 4 needs 500 tokens, Request 1's GPU slot sits idle for 480 steps! Continuous batching — also called iteration-level scheduling — schedules at the granularity of a single forward pass. The instant Request 1 emits its end-of-sequence token at step 20, the scheduler frees its KV blocks and slots Request 5 straight into the running batch on step 21. Every GPU matrix multiply stays packed with real work.",
        visual: {
          type: "timeline",
          steps: [
            { time: "Step 1", label: "Batch = [Req 1, Req 2, Req 3]", status: "active", detail: "All 3 generate 1 token in parallel" },
            { time: "Step 20", label: "Req 1 emits <EOS> ✓", status: "ok", detail: "KV blocks freed immediately — no waiting!" },
            { time: "Step 21", label: "Req 4 joins mid-flight", status: "gate", detail: "Batch = [Req 4, Req 2, Req 3] — zero idle slots" },
            { time: "Step 45", label: "Req 2 finishes → Req 5 enters", status: "ok", detail: "GPU stays saturated at high batch efficiency" }
          ]
        }
      },
      {
        title: "The Math: Why Paging Multiplies Concurrent Throughput",
        caption: "By shrinking memory waste from ~70% to under 4%, PagedAttention lets 6–8× more users share the same GPU weight read during each decode step.",
        narration: "Let's plug in real production numbers to see why paging and batching amplify each other. Suppose an H100 has 40 gigabytes available for KV cache, and each token of a Llama-8B model takes 128 kilobytes of KV state. An average 512-token conversation needs 64 megabytes. With PagedAttention, the worst-case waste is just the partially filled last block — on average half a block, or 8 tokens out of 512, barely 1.5 percent! So 40 gigabytes holds roughly 625 concurrent conversations, versus only ~78 with static 4K pre-allocation. Because all 625 users share ONE read of the model weights per step, total cluster throughput jumps by an order of magnitude.",
        formula: "B_{\\max} \\approx \\frac{\\text{VRAM}_{\\text{KV}}}{L_{\\text{avg}} \\cdot \\text{KV}_{\\text{tok}}}, \\qquad \\text{Waste}_{\\text{paged}} \\le \\frac{\\text{BlockSize} - 1}{L_{\\text{avg}}}",
        formulaNote: "B_max = max concurrent requests · VRAM_KV = 40 GB · L_avg = 512 tokens · KV_tok = 128 KB/tok → 64 MB/req → B_max ≈ 625 vs ~78 static (4K pre-alloc). BlockSize = 16 → average waste = 8 / 512 ≈ 1.5%.",
        visual: {
          type: "bars",
          title: "Max Concurrent Requests in 40 GB KV Pool (Avg 512 tok)",
          unit: " reqs",
          max: 650,
          items: [
            { label: "Static 4K Buffer", value: 78, color: "#fb7185", note: "78 reqs (87% waste)" },
            { label: "PagedAttention", value: 615, color: "#4ade80", note: "615 reqs (1.5% waste)" },
            { label: "+ Prefix Cache", value: 645, color: "#fbbf24", note: "Shared sys prompt!" }
          ]
        }
      },
      {
        title: "Turn the Knob: Chunked Prefill Stops Latency Spikes",
        caption: "Without chunking, one giant 16K-token prompt hijacks the GPU for 800 ms, freezing every other user's stream. Chunked Prefill slices it into smooth 512-token bites.",
        narration: "There is one sneaky villain left in continuous batching: giant prompts. Suppose 40 users are smoothly streaming answers at 25 milliseconds per token, and User 41 drops a 16,000-token PDF into the server. If the scheduler runs that entire 16K prefill in one monolithic pass, it monopolizes the GPU for 800 milliseconds — freezing all 40 live streams! Chunked Prefill fixes this by slicing the 16K prompt into 512-token chunks and piggybacking ONE chunk onto each decode step. Every active user keeps getting smooth tokens with sub-35-millisecond Inter-Token Latency while the GPU stays compute-saturated!",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 215" role="img" aria-label="Chunked Prefill preventing decode stalls">
            <rect x="14" y="14" width="612" height="187" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="30" y="38" fill="#fb7185" font-size="11.5" font-weight="700">WITHOUT CHUNKED PREFILL (Decode Freezes!)</text>
            <rect x="30" y="48" width="44" height="30" rx="5" fill="#38bdf8"/>
            <text x="52" y="67" text-anchor="middle" fill="#0b1117" font-size="10" font-weight="700">Dec</text>
            <rect x="80" y="48" width="320" height="30" rx="5" fill="#fb7185"/>
            <text x="240" y="67" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">16K Prompt Prefill (800 ms STALL for 40 users!)</text>
            <rect x="406" y="48" width="44" height="30" rx="5" fill="#38bdf8"/>
            <text x="428" y="67" text-anchor="middle" fill="#0b1117" font-size="10" font-weight="700">Dec</text>
            <text x="462" y="67" fill="#fb7185" font-size="11" font-weight="700">p99 ITL: 820 ms</text>

            <text x="30" y="114" fill="#4ade80" font-size="11.5" font-weight="700">WITH CHUNKED PREFILL (Smooth Interleaved Batches)</text>
            <g transform="translate(30, 126)">
              <rect x="0" y="0" width="36" height="32" rx="5" fill="#38bdf8"/>
              <rect x="38" y="0" width="52" height="32" rx="5" fill="#fbbf24"/>
              <text x="64" y="20" text-anchor="middle" fill="#0b1117" font-size="9.5" font-weight="700">C1 512t</text>

              <rect x="98" y="0" width="36" height="32" rx="5" fill="#38bdf8"/>
              <rect x="136" y="0" width="52" height="32" rx="5" fill="#fbbf24"/>
              <text x="162" y="20" text-anchor="middle" fill="#0b1117" font-size="9.5" font-weight="700">C2 512t</text>

              <rect x="196" y="0" width="36" height="32" rx="5" fill="#38bdf8"/>
              <rect x="234" y="0" width="52" height="32" rx="5" fill="#fbbf24"/>
              <text x="260" y="20" text-anchor="middle" fill="#0b1117" font-size="9.5" font-weight="700">C3 512t</text>

              <rect x="294" y="0" width="36" height="32" rx="5" fill="#38bdf8"/>
              <rect x="332" y="0" width="52" height="32" rx="5" fill="#fbbf24"/>
              <text x="358" y="20" text-anchor="middle" fill="#0b1117" font-size="9.5" font-weight="700">C4 512t</text>
            </g>
            <path class="v-dash" d="M 30 174 L 420 174" stroke="#4ade80" stroke-width="2" stroke-dasharray="6 4"/>
            <text x="434" y="146" fill="#4ade80" font-size="11.5" font-weight="700">p99 ITL: 28 ms ✓</text>
            <text x="225" y="191" text-anchor="middle" fill="#94a3b8" font-size="10.5">Decode (blue) + Prefill chunk (amber) share every GPU step</text>
          </svg>`
        }
      },
      {
        title: "Production Impact & Failure Mode to Test",
        caption: "vLLM, SGLang, and TensorRT-LLM rely on PagedAttention + Prefix Caching + Chunked Prefill. Monitor KV block preemption storms under sudden burst traffic.",
        narration: "Together, PagedAttention, Continuous Batching, Automatic Prefix Caching, and Chunked Prefill are the backbone of modern LLM serving in vLLM and SGLang — cutting enterprise cost per million tokens by 4 to 10×. The production failure mode to test under load is KV preemption: if a sudden spike of long-output requests fills 100 percent of physical KV blocks, the scheduler must evict or swap lower-priority requests back to CPU RAM and recompute them later, causing sudden tail-latency cliffs. Always alert on vLLM's KV cache utilization and preemption counters!",
        visual: {
          type: "spotlight",
          icon: "⚡",
          headline: "High-Throughput Production Serving with vLLM",
          metrics: [
            { value: "<4%", label: "KV memory waste (PagedAttention)", color: "#4ade80" },
            { value: "4–10×", label: "Higher serving throughput", color: "#fbbf24" },
            { value: "<35ms", label: "Smooth p99 ITL (Chunked Prefill)", color: "#38bdf8" }
          ],
          chips: [
            "Automatic Prefix Caching (APC)",
            "Disaggregated Prefill / Decode",
            "Test failure: KV preemption storms at 99% full"
          ]
        }
      }
    ]
  },

  /* =========================================================================
   * BONUS 34 — Mixture of Experts (MoE) & Speculative Decoding
   * ========================================================================= */
  {
    id: "34",
    orbitLesson: null,
    part: "Bonus · Architecture",
    badge: "Bonus 34",
    accent: "#a78bfa",
    duration: "~4 min",
    title: "Mixture of Experts (MoE) & Speculative Decoding",
    summary: "How sparse Mixture of Experts decouples total knowledge from per-token FLOPs, and how Speculative Decoding uses a tiny draft model + parallel verification for 2–3× faster lossless generation.",
    scenes: [
      {
        title: "The Dense Model Tax: Full Compute for Every Word",
        caption: "In a dense 70B transformer, outputting the simple word 'the' activates the exact same 70 billion parameters as solving an Olympiad proof.",
        narration: "Look at the central inefficiency of a dense transformer. Every single token — whether it is a tricky Python recursion bug or the word 'the' — has to pass through 100 percent of the feed-forward weights in every layer. That couples two things we really wish were separate: how much knowledge the model can store, and how much compute and memory bandwidth we pay per token. At the same time, autoregressive decoding forces us to generate just ONE token per forward pass even when the next four tokens are obvious. Two modern breakthroughs break both bottlenecks wide open: Mixture of Experts and Speculative Decoding.",
        visual: {
          type: "compare",
          left: {
            title: "Dense Transformer",
            badge: "100% Active",
            color: "#fb7185",
            points: [
              "Every token activates ALL parameters (e.g. 70B)",
              "More knowledge = proportionally slower decode",
              "1 forward pass = strictly 1 output token",
              "Wastes compute on easy boilerplate tokens"
            ]
          },
          right: {
            title: "Sparse MoE + Speculative",
            badge: "Sparse & Parallel",
            color: "#a78bfa",
            points: [
              "MoE: 671B total knowledge, only ~37B active/token",
              "Tiny router picks Top-2 specialized FFN experts",
              "Speculative: draft K tokens, verify in 1 target pass",
              "2–4× faster decode with 100% lossless quality"
            ]
          }
        }
      },
      {
        title: "First Principles: Sparse Mixture of Experts (MoE)",
        caption: "Replace one giant FFN with N specialist FFNs plus a lightweight Router that wakes up ONLY the Top-2 experts for each token.",
        narration: "How does Mixture of Experts break the link between knowledge and compute? Inside each transformer block, we replace the single giant feed-forward network with, say, 8 or 64 smaller specialist networks called Experts, plus a tiny linear Router. When a token's hidden vector arrives, the Router computes a quick softmax score over the experts and activates ONLY the Top-2. The other experts stay completely untouched — zero FLOPs, zero memory reads for their weights! Then we blend the two active expert outputs using their router weights. Result: a massive parameter brain with the speed of a compact model.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 220" role="img" aria-label="Sparse Mixture of Experts router activating top-2 of 6 experts">
            <rect x="12" y="12" width="616" height="196" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <rect x="26" y="84" width="90" height="52" rx="10" fill="#182430" stroke="#38bdf8" stroke-width="1.6"/>
            <text x="71" y="107" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Token x</text>
            <text x="71" y="124" text-anchor="middle" fill="#94a3b8" font-size="10">"async"</text>

            <path class="v-dash" d="M 116 110 L 166 110" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 3"/>

            <rect x="168" y="76" width="102" height="68" rx="10" fill="#1e1633" stroke="#a78bfa" stroke-width="1.8" class="v-pulse"/>
            <text x="219" y="102" text-anchor="middle" fill="#a78bfa" font-size="12" font-weight="700">Router G(x)</text>
            <text x="219" y="120" text-anchor="middle" fill="#cbd5e1" font-size="10">Top-2 Softmax</text>
            <text x="219" y="135" text-anchor="middle" fill="#4ade80" font-size="9.5">E2: 0.68 · E5: 0.32</text>

            <g transform="translate(332, 24)" font-size="10.5">
              <rect x="0" y="0" width="128" height="24" rx="6" fill="#111922" stroke="#334155"/>
              <text x="64" y="16" text-anchor="middle" fill="#64748b">Expert 1 (idle)</text>

              <rect x="0" y="30" width="128" height="26" rx="6" fill="#182b24" stroke="#4ade80" stroke-width="1.8"/>
              <text x="64" y="47" text-anchor="middle" fill="#4ade80" font-weight="700">Expert 2 · Code ✓</text>

              <rect x="0" y="62" width="128" height="24" rx="6" fill="#111922" stroke="#334155"/>
              <text x="64" y="78" text-anchor="middle" fill="#64748b">Expert 3 (idle)</text>

              <rect x="0" y="92" width="128" height="24" rx="6" fill="#111922" stroke="#334155"/>
              <text x="64" y="108" text-anchor="middle" fill="#64748b">Expert 4 (idle)</text>

              <rect x="0" y="122" width="128" height="26" rx="6" fill="#231c38" stroke="#a78bfa" stroke-width="1.8"/>
              <text x="64" y="139" text-anchor="middle" fill="#a78bfa" font-weight="700">Expert 5 · Logic ✓</text>

              <rect x="0" y="154" width="128" height="24" rx="6" fill="#111922" stroke="#334155"/>
              <text x="64" y="170" text-anchor="middle" fill="#64748b">Expert 6 (idle)</text>
            </g>

            <path class="v-dash" d="M 270 98 L 330 67" stroke="#4ade80" stroke-width="2.4" stroke-dasharray="5 3" fill="none"/>
            <path class="v-dash" d="M 270 122 L 330 159" stroke="#a78bfa" stroke-width="2.2" stroke-dasharray="5 3" fill="none"/>

            <path class="v-dash" d="M 460 67 L 516 105" stroke="#4ade80" stroke-width="2.2" stroke-dasharray="5 3" fill="none"/>
            <path class="v-dash" d="M 460 159 L 516 115" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 3" fill="none"/>

            <rect x="518" y="80" width="96" height="60" rx="10" fill="#182430" stroke="#fbbf24" stroke-width="1.6"/>
            <text x="566" y="104" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">Weighted</text>
            <text x="566" y="120" text-anchor="middle" fill="#f8fafc" font-size="10.5">0.68·E2 +</text>
            <text x="566" y="133" text-anchor="middle" fill="#f8fafc" font-size="10.5">0.32·E5</text>
          </svg>`
        }
      },
      {
        title: "Worked Trace: Speculative Decoding (Draft Fast, Verify in Parallel)",
        caption: "A tiny 1B draft model guesses 4 tokens in milliseconds; the big 70B target verifies all 4 in ONE parallel forward pass — yielding 3–4 exact tokens for the cost of 1!",
        narration: "Now look at Speculative Decoding — one of the cleverest free lunches in AI systems. Remember that reading a 70B model from RAM takes almost the same time whether we score 1 token or 4 tokens in parallel! So we pair our slow 70B target model with a tiny 1B draft model. First, the tiny draft model races ahead and guesses 4 tokens: 'def', ' fib', '(n', '):'. Next, we feed all 4 draft tokens into the 70B target model in a SINGLE parallel forward pass. Using rejection sampling, the target accepts the first three tokens with green checkmarks, catches the fourth mismatch, and immediately emits its own exact correction. You get 3 to 4 guaranteed lossless tokens in the time of 1!",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 220" role="img" aria-label="Speculative decoding draft and parallel target verification">
            <rect x="12" y="12" width="616" height="196" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="28" y="36" fill="#38bdf8" font-size="11" font-weight="700">1. TINY DRAFT MODEL (1B) — Guesses K=4 tokens in 4 ms</text>
            <g transform="translate(28, 46)" font-family="ui-monospace,monospace" font-size="12">
              <rect x="0" y="0" width="98" height="32" rx="7" fill="#182430" stroke="#38bdf8"/>
              <text x="49" y="21" text-anchor="middle" fill="#f8fafc">def</text>
              <rect x="112" y="0" width="98" height="32" rx="7" fill="#182430" stroke="#38bdf8"/>
              <text x="161" y="21" text-anchor="middle" fill="#f8fafc"> fib</text>
              <rect x="224" y="0" width="98" height="32" rx="7" fill="#182430" stroke="#38bdf8"/>
              <text x="273" y="21" text-anchor="middle" fill="#f8fafc">(n</text>
              <rect x="336" y="0" width="98" height="32" rx="7" fill="#182430" stroke="#fb7185"/>
              <text x="385" y="21" text-anchor="middle" fill="#fb7185">):</text>
            </g>

            <path class="v-dash" d="M 77 80 L 77 118 M 189 80 L 189 118 M 301 80 L 301 118 M 413 80 L 413 118" stroke="#a78bfa" stroke-width="2" stroke-dasharray="4 3"/>

            <rect x="28" y="120" width="434" height="36" rx="8" fill="#1e1633" stroke="#a78bfa" stroke-width="1.8"/>
            <text x="245" y="143" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">2. LARGE TARGET MODEL (70B) — 1 Parallel Verify Pass (12 ms)</text>

            <g transform="translate(28, 166)" font-size="11" font-weight="700">
              <text x="49" y="18" text-anchor="middle" fill="#4ade80">✓ Accept</text>
              <text x="161" y="18" text-anchor="middle" fill="#4ade80">✓ Accept</text>
              <text x="273" y="18" text-anchor="middle" fill="#4ade80">✓ Accept</text>
              <text x="385" y="18" text-anchor="middle" fill="#fb7185">✕ Fix → ", memo):"</text>
            </g>

            <rect x="480" y="54" width="132" height="122" rx="10" fill="#12212c" stroke="#4ade80" stroke-width="1.5"/>
            <text x="546" y="82" text-anchor="middle" fill="#4ade80" font-size="18" font-weight="700">4 tokens</text>
            <text x="546" y="102" text-anchor="middle" fill="#cbd5e1" font-size="11">in 1 target call!</text>
            <text x="546" y="128" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Mathematically</text>
            <text x="546" y="144" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">100% Lossless</text>
          </svg>`
        }
      },
      {
        title: "The Math: Sparse Routing & Expected Accepted Tokens",
        caption: "MoE sums only the Top-k expert outputs, while Speculative Decoding's speedup follows a geometric series in the draft acceptance rate α.",
        narration: "Both techniques have clean, memorable formulas. For Mixture of Experts, the layer output y is the weighted sum of ONLY the Top-k experts selected by router G(x) — so Mixtral 8×7B holds 47 billion total parameters while activating only 13 billion per token. For Speculative Decoding, if the draft model matches the target with probability alpha and proposes K tokens per step, the expected number of accepted tokens — including the target's bonus token — is 1 minus alpha to the K plus 1, divided by 1 minus alpha. Plug in alpha equals 0.8 and K equals 4: you get 3.36 tokens per target pass — a 2.5× real-world speedup with the exact same output distribution!",
        formula: "y = \\sum_{i \\in \\text{Top-}k} G(x)_i E_i(x), \\qquad \\mathbb{E}[\\text{tok}] = \\frac{1 - \\alpha^{K+1}}{1 - \\alpha}",
        formulaNote: "G(x)_i = router weight for expert i · E_i(x) = expert FFN output · α = draft acceptance probability · K = draft lookahead tokens. Example: α = 0.8, K = 4 → (1 − 0.8⁵) / (1 − 0.8) = 3.36 tokens per target call.",
        visual: {
          type: "matrix",
          left: {
            label: "Draft α = 0.8",
            shape: "K = 4 guesses",
            rows: [
              ["p(≥1)", "1.00"],
              ["p(≥2)", "0.80"],
              ["p(≥3)", "0.64"]
            ]
          },
          op: "∑ →",
          right: {
            label: "Geometric Sum",
            shape: "+1 bonus tok",
            rows: [
              ["p(≥4)", "0.51"],
              ["p(=5)", "0.41"],
              ["Total", "3.36"]
            ]
          },
          result: {
            label: "Net Speedup",
            shape: "100% lossless",
            rows: [
              ["Tokens", "3.36×"],
              ["Draft cost", "-25%"],
              ["Wall clock", "~2.5×"]
            ]
          }
        }
      },
      {
        title: "Turn the Knob: Draft Alignment & Sparsity Drive Speedup",
        caption: "Speculative speedup depends heavily on acceptance rate α: code and structured text hit α ≈ 0.85 (2.8× faster), while creative poetry drops α to ~0.5.",
        narration: "Here is the knob that governs speculative decoding in practice: the acceptance rate alpha between your draft model and target model. On predictable tasks like Python code, JSON extraction, or meeting summaries, a well-matched 1B draft model agrees with a 70B target 85 percent of the time, delivering nearly 2.8× wall-clock speedup. On high-temperature creative writing, alpha drops toward 0.5 and the draft overhead eats much of the gain. Meanwhile, sparse MoE gives a consistent ~3× FLOP reduction on every domain because only Top-2 experts ever wake up.",
        visual: {
          type: "bars",
          title: "Relative Single-User Decode Speedup (vs Dense 70B = 1.0×)",
          unit: "×",
          max: 3.5,
          items: [
            { label: "Dense 70B Base", value: 1.0, color: "#64748b", note: "1.0× baseline" },
            { label: "Spec (α = 0.50)", value: 1.4, color: "#fbbf24", note: "1.4× (creative text)" },
            { label: "Spec (α = 0.85)", value: 2.8, color: "#4ade80", note: "2.8× (code / JSON)" },
            { label: "Sparse MoE", value: 3.2, color: "#a78bfa", note: "3.2× (Top-2 active)" }
          ]
        }
      },
      {
        title: "Production Impact & Failure Mode to Test",
        caption: "DeepSeek-V3 and Qwen-MoE rule frontier cost-efficiency, while EAGLE/Medusa speculative heads speed up local MLX and vLLM. Watch MoE RAM size and router collapse.",
        narration: "Today's frontier open-weight models — DeepSeek-V3, Mixtral, and Qwen-MoE — all rely on sparse Mixture of Experts, while speculative decoding engines like EAGLE and Medusa are built straight into vLLM and MLX. Two critical boundaries to test: first, even though MoE only runs 2 experts per token, ALL experts still have to sit in RAM, so a 47B MoE model still needs ~26 gigabytes of 4-bit memory! Second, during MoE training, routers can suffer load collapse where every token piles onto one favorite expert unless auxiliary load-balancing keeps them evenly distributed.",
        visual: {
          type: "spotlight",
          icon: "🧠",
          headline: "Sparse Brains + Lossless Speculative Speedups",
          metrics: [
            { value: "37B/671B", label: "DeepSeek-V3 active vs total", color: "#a78bfa" },
            { value: "2–3×", label: "Lossless speculative speedup", color: "#4ade80" },
            { value: "100%", label: "Exact target distribution preserved", color: "#38bdf8" }
          ],
          chips: [
            "EAGLE / Medusa draft heads",
            "MLX supports draft-model decode",
            "Test failure: MoE RAM footprint & load collapse"
          ]
        }
      }
    ]
  },

  /* =========================================================================
   * BONUS 35 — Reasoning Models, Test-Time Compute & RLVR
   * ========================================================================= */
  {
    id: "35",
    orbitLesson: null,
    part: "Bonus · Reasoning",
    badge: "Bonus 35",
    accent: "#fb7185",
    duration: "~4 min",
    title: "Reasoning Models, Test-Time Compute & RLVR",
    summary: "Why scaling pretraining hits data walls, how test-time thinking tokens unlock System-2 self-checking and backtracking, and how RLVR / GRPO trains reasoning using automated verifiers.",
    scenes: [
      {
        title: "The Reflex Trap: Fixed Compute Per Token Hits a Wall",
        caption: "Standard LLMs spend the exact same FLOPs whether answering '2+2' or debugging a race condition — forcing System-1 guesses on System-2 problems.",
        narration: "For years, the only reliable way to make AI smarter was pretraining bigger models on more internet text. But we are running out of fresh high-quality human text, and standard LLMs suffer from a structural flaw: they spend the exact same fixed amount of compute on every token. Ask a standard LLM a subtle math proof or a multi-file concurrency bug, and it has to blurt out the first token immediately — like a human trying to solve chess in their head without pausing to think. To break past that wall, AI shifted to a second scaling axis: Test-Time Compute.",
        visual: {
          type: "compare",
          left: {
            title: "Standard LLM (System 1)",
            badge: "Fixed FLOPs",
            color: "#94a3b8",
            points: [
              "Answers immediately with zero scratchpad search",
              "Commits to early mistakes and hallucinates forward",
              "Same compute spent on 'Hi' and Olympiad math",
              "Hits pretraining data wall on novel logic"
            ]
          },
          right: {
            title: "Reasoning Model (System 2)",
            badge: "Test-Time Compute",
            color: "#fb7185",
            points: [
              "Generates hidden <think> chains before answering",
              "Tests hypotheses, catches edge cases, backtracks",
              "Scales accuracy smoothly with thinking token budget",
              "Trained via RLVR on verifiable math & code tasks"
            ]
          }
        }
      },
      {
        title: "First Principles: Thinking Tokens as On-the-Fly Search",
        caption: "Every <think> token writes intermediate state into the KV cache, turning the transformer into an iterative verifier that can catch and fix its own bugs.",
        narration: "Why does generating extra thinking tokens actually make the same neural weights smarter? Because a transformer has fixed depth — say 80 layers — per token. By writing intermediate reasoning steps into a scratchpad, the model loops its own thoughts back through all 80 layers hundreds of times! Watch what happens inside a reasoning trace: the model proposes a solution, runs a mental test case, says 'Wait — if n equals 0 this divides by zero!', backtracks to a cleaner algorithm, verifies it, and ONLY then emits the final answer. Extra tokens literally buy extra search depth at inference time.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 220" role="img" aria-label="Reasoning model thinking loop with self-check and backtracking">
            <rect x="12" y="12" width="616" height="196" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <rect x="24" y="84" width="84" height="52" rx="9" fill="#182430" stroke="#38bdf8"/>
            <text x="66" y="106" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Hard</text>
            <text x="66" y="122" text-anchor="middle" fill="#f8fafc" font-size="11">Prompt</text>

            <rect x="132" y="28" width="356" height="164" rx="12" fill="#16111c" stroke="#fb7185" stroke-dasharray="6 4" stroke-width="1.6"/>
            <text x="310" y="48" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">&lt;think&gt; TEST-TIME SEARCH LOOP &lt;/think&gt;</text>

            <rect x="150" y="64" width="136" height="44" rx="8" fill="#182430" stroke="#fbbf24"/>
            <text x="218" y="83" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">1. Draft Plan</text>
            <text x="218" y="99" text-anchor="middle" fill="#cbd5e1" font-size="10">Try greedy split...</text>

            <rect x="330" y="64" width="142" height="44" rx="8" fill="#2a141d" stroke="#fb7185" class="v-pulse"/>
            <text x="401" y="83" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">2. Self-Check ✕</text>
            <text x="401" y="99" text-anchor="middle" fill="#fda4af" font-size="10">"Wait, fails n=0!"</text>

            <rect x="230" y="132" width="168" height="44" rx="8" fill="#142921" stroke="#4ade80" stroke-width="1.6"/>
            <text x="314" y="151" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">3. Backtrack & Verify ✓</text>
            <text x="314" y="167" text-anchor="middle" fill="#cbd5e1" font-size="10">DP handles all edge cases</text>

            <path class="v-dash" d="M 108 110 L 148 86" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
            <path class="v-dash" d="M 286 86 L 328 86" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
            <path class="v-dash" d="M 401 108 C 401 124 390 124 358 132" stroke="#fb7185" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
            <path class="v-dash" d="M 398 154 L 520 118" stroke="#4ade80" stroke-width="2.4" stroke-dasharray="5 3" fill="none"/>

            <rect x="522" y="84" width="94" height="52" rx="9" fill="#142921" stroke="#4ade80" stroke-width="1.8"/>
            <text x="569" y="106" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="700">Verified</text>
            <text x="569" y="122" text-anchor="middle" fill="#f8fafc" font-size="11">Answer</text>
          </svg>`
        }
      },
      {
        title: "Worked Trace: RLVR & GRPO (Learning Without Human Step Labels)",
        caption: "Sample G rollouts for a problem, run an automated math or unit-test verifier, and reinforce the rollouts that beat the group average — no critic network needed!",
        narration: "How do we teach a model to backtrack and self-check without paying humans to write millions of reasoning chains? Enter RLVR — Reinforcement Learning with Verifiable Rewards — powered by algorithms like GRPO. For one coding or math problem, the model generates a group of, say, 8 independent reasoning rollouts. Each final answer is checked by an objective, deterministic verifier: does the Python code pass all unit tests? Does the final equation match the exact symbolic answer? Correct rollouts get reward 1; wrong ones get 0. GRPO then compares each rollout against the group's own average and reinforces the exact thinking tokens that led to verification. Backtracking emerges naturally because it wins rewards!",
        visual: {
          type: "flow",
          nodes: [
            { icon: "🎲", label: "Sample G=8", sub: "Diverse <think> paths", color: "#38bdf8" },
            { icon: "🧪", label: "Run Verifier", sub: "Unit tests / math", color: "#fbbf24" },
            { icon: "📊", label: "Group Score", sub: "r_i − mean(r)", color: "#a78bfa" },
            { icon: "⬆️", label: "GRPO Update", sub: "Reinforce winners", color: "#4ade80" }
          ],
          packet: "No human step-by-step labels · No separate Value/Critic network"
        }
      },
      {
        title: "The Math: GRPO Group-Relative Advantage",
        caption: "Instead of training a massive separate Critic model like PPO, GRPO normalizes rewards inside each sampled group to compute advantage A_i directly.",
        narration: "Look how remarkably clean GRPO's advantage formula is compared to classic PPO. Classic PPO required a second billion-parameter Critic neural network just to estimate how good a response was. GRPO throws the Critic away! Instead, for one prompt, we sample G rollouts and collect their verifiable rewards r_1 through r_G. The advantage A_i of rollout i is simply its reward minus the group mean, divided by the group standard deviation. Plug in concrete numbers: suppose 4 rollouts get rewards 1, 0, 1, 0. Mean is 0.5, standard deviation is 0.5. The two winning rollouts get advantage plus 1.0 — pushing their probabilities up — while the two failing rollouts get minus 1.0, pushing them down!",
        formula: "A_i = \\frac{r_i - \\operatorname{mean}(\\{r_1, \\dots, r_G\\})}{\\operatorname{std}(\\{r_1, \\dots, r_G\\}) + \\epsilon}",
        formulaNote: "r_i ∈ {0, 1} = automated verifier reward for rollout i · G = group size (e.g. 8–16 rollouts/prompt) · ε = tiny stability constant. Example: r = [1, 0, 1, 0] → mean = 0.5, std = 0.5 → A = [+1.0, -1.0, +1.0, -1.0].",
        visual: {
          type: "bars",
          title: "GRPO Advantage Signal Across 4 Sampled Rollouts",
          max: 100,
          items: [
            { label: "Rollout 1 (Pass)", value: 92, color: "#4ade80", note: "r=1 → A = +1.0 ↑" },
            { label: "Rollout 2 (Fail)", value: 22, color: "#fb7185", note: "r=0 → A = -1.0 ↓" },
            { label: "Rollout 3 (Pass)", value: 92, color: "#4ade80", note: "r=1 → A = +1.0 ↑" },
            { label: "Rollout 4 (Fail)", value: 22, color: "#fb7185", note: "r=0 → A = -1.0 ↓" }
          ]
        }
      },
      {
        title: "Turn the Knob: Thinking Budget vs Accuracy & Latency",
        caption: "More thinking tokens boost hard math/code accuracy dramatically, then plateau — while token cost and latency keep climbing linearly.",
        narration: "Test-time compute introduces a brand-new engineering knob: the thinking token budget. On hard algorithmic coding or math benchmarks, jumping from 0 thinking tokens to 1,000 thinking tokens can skyrocket pass-at-1 accuracy from 38 percent to 74 percent, and 4,000 tokens pushes it near 89 percent. Notice the tradeoff on the right side of the curve, though: latency and API cost grow linearly with every thinking token, and past the sweet spot you hit an 'overthinking' plateau where the model second-guesses a correct answer. Smart AI systems route easy queries to fast zero-think mode and reserve deep thinking budgets for genuinely hard tasks.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 215" role="img" aria-label="Test-time compute thinking budget versus accuracy and cost">
            <rect x="14" y="14" width="612" height="187" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <line x1="64" y1="170" x2="584" y2="170" stroke="#475569" stroke-width="1.5"/>
            <line x1="64" y1="32" x2="64" y2="170" stroke="#475569" stroke-width="1.5"/>

            <path d="M 74 140 C 160 110 260 66 400 50 C 480 44 530 43 574 44" fill="none" stroke="#4ade80" stroke-width="3"/>
            <path class="v-dash" d="M 74 162 L 574 48" fill="none" stroke="#fb7185" stroke-width="2.2" stroke-dasharray="6 4"/>

            <circle cx="74" cy="140" r="5" fill="#4ade80"/>
            <text x="86" y="136" fill="#cbd5e1" font-size="10.5">0 tok: 38%</text>
            <circle cx="240" cy="76" r="5.5" fill="#4ade80"/>
            <text x="252" y="72" fill="#4ade80" font-size="10.5" font-weight="700">1K tok: 74%</text>
            <circle cx="410" cy="49" r="6" fill="#fbbf24" class="v-pulse"/>
            <text x="422" y="42" fill="#fbbf24" font-size="10.5" font-weight="700">4K tok: 89% (Sweet Spot)</text>

            <line x1="410" y1="49" x2="410" y2="170" stroke="#fbbf24" stroke-dasharray="4 4" stroke-opacity="0.6"/>
            <text x="568" y="80" text-anchor="end" fill="#fb7185" font-size="11" font-weight="700">Latency & Cost ↑</text>
            <text x="568" y="156" text-anchor="end" fill="#94a3b8" font-size="10">Overthinking zone</text>

            <text x="324" y="191" text-anchor="middle" fill="#94a3b8" font-size="11.5">Test-Time Thinking Token Budget (0 → 8,000 tokens)</text>
            <text x="24" y="104" text-anchor="middle" fill="#94a3b8" font-size="11" transform="rotate(-90 24 104)">Accuracy / Cost</text>
          </svg>`
        }
      },
      {
        title: "Production Impact & Failure Mode to Test",
        caption: "o1/o3, DeepSeek-R1, and Claude Extended Thinking redefine coding and math agents. Always guard against reward hacking and overthinking loops on simple prompts.",
        narration: "RLVR and test-time compute power today's strongest reasoning models — OpenAI o1 and o3, DeepSeek-R1, and Claude Extended Thinking — letting autonomous coding agents debug real repositories and solve complex architecture tasks. Two production failure modes to test carefully: first, reward hacking during RLVR, where a model finds shortcuts to pass weak unit tests without solving the real problem; second, runaway thinking budgets in production, where a reasoning model burns 3,000 tokens over-analyzing a simple 'format this date' request. Pair reasoning models with a fast router and hard `max_thinking_tokens` caps!",
        visual: {
          type: "spotlight",
          icon: "💡",
          headline: "Test-Time Compute + Automated Verifiers (RLVR)",
          metrics: [
            { value: "2×", label: "Accuracy leap on hard math/code", color: "#4ade80" },
            { value: "0", label: "Human step-by-step labels needed", color: "#38bdf8" },
            { value: "GRPO", label: "Critic-free group RL updates", color: "#fb7185" }
          ],
          chips: [
            "DeepSeek-R1 / o3 / Extended Thinking",
            "Route easy vs hard prompts",
            "Test failure: reward hacking & overthinking"
          ]
        }
      }
    ]
  },

  /* =========================================================================
   * BONUS 36 — Long Context, FlashAttention & Ring Attention
   * ========================================================================= */
  {
    id: "36",
    orbitLesson: null,
    part: "Bonus · Long Context",
    badge: "Bonus 36",
    accent: "#38bdf8",
    duration: "~4 min",
    title: "Long Context, FlashAttention & Ring Attention",
    summary: "Why naive attention hits an O(N²) HBM memory wall, how FlashAttention tiles Q/K/V inside fast on-chip SRAM with exact online softmax, and how Ring Attention scales to 1M+ tokens across GPUs.",
    scenes: [
      {
        title: "The Quadratic HBM Wall: Why Naive Attention OOMs",
        caption: "Standard attention materializes the full N × N score matrix in slow GPU HBM — at 128K tokens, a single layer's attention matrix explodes past 1 terabyte!",
        narration: "Why did early transformers choke at just 2,048 tokens? Look at standard scaled dot-product attention: you multiply Q times K-transpose to build an N-by-N score matrix, write that giant matrix out to slow GPU High-Bandwidth Memory — HBM — read it back to apply softmax, write it back again, and read it a third time to multiply by V. At N equals 128,000 tokens across 32 attention heads in FP16, that single intermediate N-by-N matrix would require over 1 TERABYTE of VRAM! Even at smaller lengths, the GPU spends 90 percent of its time hauling that giant matrix back and forth between HBM and the compute cores.",
        visual: {
          type: "memory",
          title: "Naive Attention HBM Traffic at N = 128K Tokens (32 Heads, FP16)",
          usedLabel: "INSTANT OOM WALL",
          totalLabel: "80 GB H100 VRAM",
          blocks: [
            { label: "Q, K, V", size: "~1.0 GB", color: "#4ade80", tag: "O(N) tiny" },
            { label: "S = QKᵀ Matrix", size: "1,048 GB!", color: "#fb7185", tag: "O(N²) crash" },
            { label: "P = softmax(S)", size: "1,048 GB!", color: "#fb7185", tag: "HBM read/write" },
            { label: "Output O", size: "~0.3 GB", color: "#38bdf8", tag: "O(N) tiny" }
          ],
          arrows: ["Standard attention writes & re-reads O(N²) matrices in slow HBM"]
        }
      },
      {
        title: "First Principles: FlashAttention Tiles Inside Fast On-Chip SRAM",
        caption: "FlashAttention streams tiny tiles of Q, K, V into ultra-fast on-chip SRAM, fuses the entire attention kernel there, and NEVER writes the N × N matrix to HBM!",
        narration: "FlashAttention's genius is IO-awareness — designing the algorithm around the GPU's memory hierarchy. Every GPU has two memory tiers: a huge but slower HBM pool of 80 gigabytes at ~3 terabytes per second, and a tiny but blindingly fast on-chip SRAM cache of ~20 megabytes at 19 terabytes per second. Instead of computing the whole N-by-N matrix at once, FlashAttention slices Q, K, and V into small tiles that fit right inside SRAM. It loads one Q tile and streams K, V tiles past it, fusing QK-transpose, softmax, and times-V completely inside SRAM, then writes ONLY the final compact output O back to HBM. The N-by-N matrix never even exists in HBM!",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 220" role="img" aria-label="FlashAttention tiling Q K V between slow HBM and fast on-chip SRAM">
            <rect x="12" y="12" width="616" height="196" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <rect x="34" y="26" width="572" height="72" rx="11" fill="#132533" stroke="#38bdf8" stroke-width="1.8"/>
            <text x="320" y="47" text-anchor="middle" fill="#38bdf8" font-size="12.5" font-weight="700">ON-CHIP GPU SRAM (~20 MB · 19 TB/s — 6× Faster!)</text>
            <rect x="66" y="57" width="128" height="28" rx="6" fill="#182430" stroke="#fbbf24"/>
            <text x="130" y="75" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">Tile Q_i, K_j, V_j</text>
            <text x="212" y="75" fill="#94a3b8" font-size="13">→</text>
            <rect x="232" y="57" width="194" height="28" rx="6" fill="#142921" stroke="#4ade80" class="v-pulse"/>
            <text x="329" y="75" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">Fused QKᵀ + Online Softmax × V</text>
            <text x="444" y="75" fill="#94a3b8" font-size="13">→</text>
            <rect x="462" y="57" width="112" height="28" rx="6" fill="#182430" stroke="#38bdf8"/>
            <text x="518" y="75" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">Update O_i</text>

            <path class="v-dash" d="M 150 144 L 150 98" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="5 3"/>
            <text x="225" y="126" fill="#fbbf24" font-size="10.5" font-weight="700">Stream small tiles up</text>
            <path class="v-dash" d="M 490 98 L 490 144" stroke="#4ade80" stroke-width="2.4" stroke-dasharray="5 3"/>
            <text x="410" y="126" fill="#4ade80" font-size="10.5" font-weight="700">Write ONLY final O</text>

            <rect x="34" y="146" width="572" height="48" rx="11" fill="#181c24" stroke="#475569" stroke-width="1.5"/>
            <text x="320" y="167" text-anchor="middle" fill="#cbd5e1" font-size="12" font-weight="700">GPU HBM (80 GB · ~3 TB/s) — Stores Q, K, V, O only</text>
            <text x="320" y="185" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">N × N attention matrix is NEVER materialized in HBM → O(N) memory!</text>
          </svg>`
        }
      },
      {
        title: "Worked Trace: How Online Softmax Stays 100% Exact",
        caption: "Softmax normally needs the global row max and sum. Online Softmax tracks a running max m and denominator l, rescaling past tiles whenever a larger score arrives.",
        narration: "Wait — how can you compute softmax one tile at a time if softmax needs the sum of exponentials across the ENTIRE row? That is the magic of Online Softmax! As we process Tile 1 of keys, we keep two tiny running statistics in SRAM: the local maximum score m_1, and the running exponential sum l_1. When Tile 2 arrives, maybe it contains a bigger attention score m_2! No problem: we simply rescale our previous partial output by e to the m_1 minus m_2 — mathematically correcting the old denominator on the fly — and add Tile 2's contribution. After the last tile finishes, the result is bit-for-bit exact attention, not an approximation!",
        visual: {
          type: "layers",
          inputLabel: "Stream K/V tiles j = 1, 2, …, T inside SRAM",
          outputLabel: "Exact Attention Output O (zero approximation error!)",
          stack: [
            { label: "Step 3 · Finalize Output O_i", sub: "Divide accumulated numerator by running sum l_new", color: "#4ade80" },
            { label: "Step 2 · Rescale Past Tiles", sub: "Multiply old O and l by exp(m_old − m_new) when a bigger score arrives", color: "#fbbf24" },
            { label: "Step 1 · Local Tile Softmax", sub: "Compute tile scores S_ij, local max m̃, and local sum l̃ in SRAM", color: "#38bdf8" }
          ]
        }
      },
      {
        title: "The Math: Online Softmax Update & O(N) Memory",
        caption: "Tracking running (m, l) turns quadratic O(N²) attention memory into linear O(N) memory while running 2–4× faster by eliminating HBM round-trips.",
        narration: "Here is the exact Online Softmax update equation. Whenever a new tile brings local max m-tilde and local sum l-tilde, we update m_new to the max of old m and m-tilde. Then we rescale the old running output O by l times e to the m minus m_new, add the new tile's contribution scaled by e to the m-tilde minus m_new, and divide by the updated denominator. Plug in real scale: at N equals 65,536 tokens, naive attention requires O of N-squared — over 8.6 gigabytes per head-matrix in HBM. FlashAttention keeps only O of N — around 256 kilobytes per tile in SRAM — delivering exact attention 2 to 4× faster!",
        formula: "m_{\\text{new}} = \\max(m, \\tilde{m}), \\quad O_{\\text{new}} = \\frac{l\\,e^{m-m_{\\text{new}}} O + e^{\\tilde{m}-m_{\\text{new}}} \\tilde{P} V_j}{l\\,e^{m-m_{\\text{new}}} + \\tilde{l}\\,e^{\\tilde{m}-m_{\\text{new}}}}",
        formulaNote: "m, l = running max & exp-sum from prior tiles · m̃, l̃, P̃ = current tile's max, sum & unnormalized weights · V_j = current Value tile. Complexity drops from O(N²) HBM memory to O(N)!",
        visual: {
          type: "matrix",
          left: {
            label: "Naive Attention",
            shape: "N = 65,536 tok",
            rows: [
              ["HBM Mem", "O(N²)"],
              ["Per Head", "8.6 GB"],
              ["Bottleneck", "HBM I/O"]
            ]
          },
          op: "vs",
          right: {
            label: "FlashAttention",
            shape: "Tiled SRAM",
            rows: [
              ["HBM Mem", "O(N)"],
              ["SRAM Tile", "256 KB"],
              ["Accuracy", "100% Exact"]
            ]
          },
          result: {
            label: "Net Gain",
            shape: "Exact Math",
            rows: [
              ["Memory", "~30,000× less"],
              ["Speed", "2–4× faster"],
              ["Max Ctx", "128K+"]
            ]
          }
        }
      },
      {
        title: "Scaling to 1 Million Tokens: Ring Attention Across GPUs",
        caption: "When even O(N) KV cache outgrows one GPU, Ring Attention splits the sequence across GPUs in a ring — passing K/V blocks while overlapping FlashAttention compute.",
        narration: "FlashAttention solves single-GPU attention, but what if you want to train or prefill a 1-million-token book or codebase where even the linear O of N KV cache exceeds a single GPU's 80 gigabytes? That is where Ring Attention comes in. You split the 1-million-token sequence across, say, 4 or 8 GPUs connected in a logical ring. Each GPU holds its own local chunk of Queries Q, and runs FlashAttention against its local K and V block while SIMULTANEOUSLY sending that K, V block to the next GPU in the ring! After N-minus-1 hops, every Query has attended to every Key across the entire million-token context, with network communication completely hidden behind GPU compute.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 220" role="img" aria-label="Ring Attention circulating K V blocks across 4 GPUs">
            <rect x="12" y="12" width="616" height="196" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <rect x="66" y="34" width="136" height="58" rx="10" fill="#182430" stroke="#38bdf8" stroke-width="1.8"/>
            <text x="134" y="58" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">GPU 0</text>
            <text x="134" y="76" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Q₀ + FlashAttn(K,V)</text>

            <rect x="438" y="34" width="136" height="58" rx="10" fill="#182430" stroke="#4ade80" stroke-width="1.8"/>
            <text x="506" y="58" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">GPU 1</text>
            <text x="506" y="76" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Q₁ + FlashAttn(K,V)</text>

            <rect x="438" y="132" width="136" height="58" rx="10" fill="#182430" stroke="#fbbf24" stroke-width="1.8"/>
            <text x="506" y="156" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">GPU 2</text>
            <text x="506" y="174" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Q₂ + FlashAttn(K,V)</text>

            <rect x="66" y="132" width="136" height="58" rx="10" fill="#182430" stroke="#a78bfa" stroke-width="1.8"/>
            <text x="134" y="156" text-anchor="middle" fill="#a78bfa" font-size="12" font-weight="700">GPU 3</text>
            <text x="134" y="174" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Q₃ + FlashAttn(K,V)</text>

            <path class="v-dash" d="M 204 63 L 434 63" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="6 4"/>
            <text x="320" y="54" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">Pass K₀,V₀ ──▶</text>

            <path class="v-dash" d="M 506 94 L 506 130" stroke="#4ade80" stroke-width="2.4" stroke-dasharray="6 4"/>
            <path class="v-dash" d="M 434 161 L 204 161" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="6 4"/>
            <text x="320" y="180" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">◀── Pass K₂,V₂</text>
            <path class="v-dash" d="M 134 130 L 134 94" stroke="#a78bfa" stroke-width="2.4" stroke-dasharray="6 4"/>

            <rect x="242" y="88" width="156" height="46" rx="9" fill="#12212c" stroke="#38bdf8" stroke-opacity="0.6"/>
            <text x="320" y="108" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">1M+ Token Context</text>
            <text x="320" y="124" text-anchor="middle" fill="#94a3b8" font-size="10">Comm overlapped w/ math</text>
          </svg>`
        }
      },
      {
        title: "Production Impact & Failure Mode to Test",
        caption: "FlashAttention-2/3 and Ring Attention enable 128K–1M+ contexts in every modern LLM. Still test 'Lost in the Middle' recall — long memory doesn't guarantee perfect retrieval!",
        narration: "FlashAttention is now fused into PyTorch SDPA, MLX, and vLLM by default, while Ring Attention powers million-token models for whole-repo coding and multi-hour NoteEchoes transcripts. Yet there is one crucial engineering boundary to always test: just because a model can FIT 200,000 tokens without crashing does not mean it attends to every fact equally! Models suffer from 'Lost in the Middle' attention dilution, where needles buried in the middle of a giant prompt are missed far more often than facts at the start or end. For precise enterprise lookup, Hybrid RAG plus reranking still beats dumping 500 pages into context.",
        visual: {
          type: "spotlight",
          icon: "⚡",
          headline: "Exact O(N) Attention from Laptop MLX to 1M-Token Rings",
          metrics: [
            { value: "O(N)", label: "FlashAttention HBM memory", color: "#38bdf8" },
            { value: "2–4×", label: "Faster exact attention kernel", color: "#4ade80" },
            { value: "1M+", label: "Tokens via Ring Attention", color: "#fbbf24" }
          ],
          chips: [
            "FlashAttention-3 (Hopper async)",
            "PyTorch SDPA & MLX default",
            "Test failure: Lost-in-the-Middle recall decay"
          ]
        }
      }
    ]
  }
]);
