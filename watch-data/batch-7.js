window.WATCH_EPISODES = (window.WATCH_EPISODES || []).concat([
  /* =========================================================================
   * INTERVIEW 37 — MFlash: Classification, Ranking & Safe File Actions
   * ========================================================================= */
  {
    id: "37",
    orbitLesson: null,
    orbitInterview: "0",
    category: "interview",
    part: "Interview · Resume",
    badge: "Interview 37",
    accent: "#38bdf8",
    duration: "~4 min",
    title: "MFlash: Classification, Ranking & Safe File Actions",
    summary: "How a 290,890-parameter classifier routes 74 action templates, an MPNet ranker (1.05M trainable params) scores candidates, 4 capability adapters isolate skills, and 5 file operations stay safe behind deterministic checks.",
    scenes: [
      {
        title: "The Problem: Prompting a Giant LLM to Move Your Files",
        caption: "Asking a monolithic LLM to pick tools and directly run shell commands is slow, expensive, and one hallucinated path away from wiping a directory.",
        narration: "Imagine building a local macOS assistant that can search your files, query Apple Notes, and safely reorganize folders. The naive 2023 approach is to dump 74 tool definitions into a giant LLM prompt and let it emit shell commands. Two things immediately break. First, latency and cost explode: pushing thousands of schema tokens through a billion-parameter decoder just to decide between 'rename file' and 'search notes' burns seconds and battery. Second, safety collapses: an LLM treats text and authority identically, so a subtly worded filename or stale directory listing can trick it into overwriting the wrong file. In MFlash, we flipped the architecture from first principles: separate fast intent routing, contextual ranking, modular capability adapters, and deterministic execution gates.",
        visual: {
          type: "compare",
          left: {
            title: "Monolithic LLM Tool-Caller",
            badge: "Fragile & Slow",
            color: "#fb7185",
            points: [
              "Stuffs 74 tool schemas into every prompt (high latency)",
              "Free-form shell/path generation risks hallucinated targets",
              "One fine-tune pass causes catastrophic forgetting across skills",
              "No stale-state check if a file changed after observation"
            ]
          },
          right: {
            title: "MFlash Decoupled Decision Stack",
            badge: "Fast & Verified",
            color: "#38bdf8",
            points: [
              "290,890-param classifier routes 74 templates in <2 ms",
              "MPNet dual encoder (1.05M trainable) ranks exact candidates",
              "4 typed capability adapters isolate skills cleanly",
              "5 file ops gated by SHA-256, SQLite WAL & reversible undo"
            ]
          }
        }
      },
      {
        title: "The Breakthrough: Specialize Routing, Ranking, Adapters & Gates",
        caption: "Instead of one bloated model doing everything, MFlash uses a four-stage funnel where the model proposes and deterministic code disposes.",
        narration: "Think of MFlash like a well-run airport rather than a single overwhelmed clerk. First, a featherweight 290,890-parameter PyTorch classifier reads the user utterance and routes it to one of 74 structured action templates — deciding *what kind* of intent this is before heavy compute ever wakes up. Second, an MPNet dual-encoder ranker with 1.05 million trainable parameters scores concrete candidates — like which specific file or note matches the request — using embeddings trained with contrastive learning and hard negatives. Third, execution dispatches through four isolated capability adapters: files, retrieval, Apple Notes, and macOS actions. Finally, any of the five file mutations must pass through deterministic safety rings before touching disk.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 220" role="img" aria-label="MFlash four-stage architecture from classifier to deterministic file safety gate">
            <rect x="10" y="10" width="620" height="200" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="28" y="34" fill="#94a3b8" font-size="11" font-weight="700">MFLASH ARCHITECTURE: MODEL PROPOSES → DETERMINISTIC RUNTIME VERIFIES</text>

            <rect x="24" y="54" width="128" height="74" rx="10" fill="#182430" stroke="#38bdf8" stroke-width="1.6"/>
            <text x="88" y="76" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">1. Classifier</text>
            <text x="88" y="94" text-anchor="middle" fill="#f8fafc" font-size="10">290,890 params</text>
            <text x="88" y="110" text-anchor="middle" fill="#94a3b8" font-size="9.5">Routes 74 templates</text>

            <path class="v-dash" d="M 152 91 L 180 91" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 3" fill="none"/>

            <rect x="180" y="54" width="132" height="74" rx="10" fill="#182430" stroke="#a78bfa" stroke-width="1.6"/>
            <text x="246" y="76" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">2. MPNet Ranker</text>
            <text x="246" y="94" text-anchor="middle" fill="#f8fafc" font-size="10">1.05M trainable</text>
            <text x="246" y="110" text-anchor="middle" fill="#94a3b8" font-size="9.5">Hard-neg InfoNCE</text>

            <path class="v-dash" d="M 312 91 L 340 91" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 3" fill="none"/>

            <rect x="340" y="54" width="126" height="74" rx="10" fill="#182430" stroke="#fbbf24" stroke-width="1.6"/>
            <text x="403" y="76" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">3. 4 Adapters</text>
            <text x="403" y="94" text-anchor="middle" fill="#f8fafc" font-size="9.5">Files · Retrieval</text>
            <text x="403" y="110" text-anchor="middle" fill="#94a3b8" font-size="9.5">Notes · macOS</text>

            <path class="v-dash" d="M 466 91 L 494 91" stroke="#4ade80" stroke-width="2" stroke-dasharray="5 3" fill="none"/>

            <rect class="v-pulse" x="494" y="54" width="122" height="74" rx="10" fill="#182430" stroke="#4ade80" stroke-width="1.8"/>
            <text x="555" y="76" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">4. Safety Gate</text>
            <text x="555" y="94" text-anchor="middle" fill="#f8fafc" font-size="9.5">SHA-256 + WAL</text>
            <text x="555" y="110" text-anchor="middle" fill="#94a3b8" font-size="9.5">5 safe file ops</text>

            <rect x="24" y="146" width="592" height="46" rx="8" fill="#111827" stroke="#334155" stroke-width="1"/>
            <text x="38" y="166" fill="#4ade80" font-size="10.5" font-weight="700">5 Model-Assisted File Ops:</text>
            <text x="206" y="166" fill="#f8fafc" font-size="10.5">copy · move · rename · reversible trash · restore</text>
            <text x="38" y="182" fill="#94a3b8" font-size="9.5">Zero direct shell execution: every op binds to observed SHA-256 hash, mtime, idempotency key, and collision-safe undo receipt.</text>
          </svg>`
        }
      },
      {
        title: "Worked Trace: From User Request to Verified File Rename",
        caption: "Watch a real request flow from utterance to a verified, undoable rename without ever trusting raw LLM path strings.",
        narration: "Let's trace a concrete request: 'Rename my Q3 draft invoice to Q3_Final.pdf.' First, the 290,890-parameter classifier embeds the query and fires Template #14: `file.rename`, with probability 0.94. Next, the MPNet ranker scores three candidate files observed in the workspace: `Q3_invoice_draft.pdf` scores 0.91, while two hard negatives — `Q2_invoice_draft.pdf` and `Q3_notes.txt` — score 0.42 and 0.31. Third, the Files capability adapter packages a typed proposal binding the target path to its observed SHA-256 digest and modification timestamp. Before renaming, the deterministic gate verifies the path stays inside the allowed root, re-hashes the file to reject stale state, writes an intent receipt into SQLite WAL, and executes an atomic rename with a recorded undo path.",
        visual: {
          type: "timeline",
          steps: [
            { time: "1.2 ms", label: "Classifier → Template #14 (file.rename)", status: "ok", detail: "290,890-param model predicts p = 0.94 across 74 classes (passes 0.75 gate)." },
            { time: "9.4 ms", label: "MPNet Ranker → Top Candidate Selected", status: "ok", detail: "Q3_invoice_draft.pdf (0.91) beats hard negative Q2_invoice_draft.pdf (0.42)." },
            { time: "11.0 ms", label: "Files Adapter → Observation-Bound Proposal", status: "active", detail: "Attaches observed SHA-256 (9f3a...c2) + mtime + idempotency key." },
            { time: "12.5 ms", label: "Deterministic Gate → WAL Commit & Rename", status: "gate", detail: "Path allowlist OK, SHA-256 unchanged, SQLite WAL receipt written → atomic rename." }
          ]
        }
      },
      {
        title: "The Math Made Intuitive: Hard-Negative Contrastive Ranking",
        caption: "InfoNCE loss pulls the user query toward the true target file while actively pushing look-alike distractors apart on the unit hypersphere.",
        narration: "Why did our 1.05-million-trainable-parameter MPNet ranker need hard negatives instead of random negatives? Because in a real filesystem, random negatives like 'vacation.jpg' are trivially far from 'Q3 invoice.' The real danger is near-miss look-alikes like 'Q2_invoice_draft.pdf' vs 'Q3_invoice_draft.pdf.' InfoNCE contrastive loss fixes this geometrically. We compute cosine similarity between query q and positive candidate d-plus, divide by temperature tau, and place it over the sum of exponentials of the positive plus hard negatives d-minus. Suppose cosine similarity to Q3_invoice is 0.91, to hard negative Q2_invoice is 0.42, and tau is 0.1. The scaled scores are 9.1 versus 4.2 — exponentiating gives a sharp 99.3% probability on the true file and a tiny loss of 0.007.",
        formula: "\\mathcal{L}_{\\text{InfoNCE}} = -\\log \\frac{\\exp\\big(\\text{sim}(q, d^+) / \\tau\\big)}{\\exp\\big(\\text{sim}(q, d^+) / \\tau\\big) + \\sum_{j=1}^{K} \\exp\\big(\\text{sim}(q, d_j^-) / \\tau\\big)}",
        formulaNote: "q = query embedding, d⁺ = true target candidate, dⱼ⁻ = hard-negative distractors (e.g., Q2 vs Q3 files), sim = cosine similarity, τ = temperature (0.1). With sim(q,d⁺)=0.91 and sim(q,d⁻)=0.42 at τ=0.1, softmax puts 99.3% mass on d⁺.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 210" role="img" aria-label="MPNet cosine similarity pulling positive candidate closer and pushing hard negatives away">
            <rect x="10" y="10" width="620" height="190" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="28" y="34" fill="#94a3b8" font-size="11" font-weight="700">MPNET EMBEDDING SPACE (UNIT HYPERSPHERE)</text>

            <circle cx="170" cy="118" r="72" fill="none" stroke="#334155" stroke-width="1.5" stroke-dasharray="4 4"/>
            <line x1="170" y1="118" x2="232" y2="82" stroke="#38bdf8" stroke-width="2.6"/>
            <circle cx="232" cy="82" r="6" fill="#38bdf8"/>
            <text x="244" y="80" fill="#38bdf8" font-size="10.5" font-weight="700">q: "Q3 draft invoice"</text>

            <line x1="170" y1="118" x2="238" y2="96" stroke="#4ade80" stroke-width="2.4"/>
            <circle class="v-pulse" cx="238" cy="96" r="6" fill="#4ade80"/>
            <text x="248" y="104" fill="#4ade80" font-size="10.5" font-weight="700">d⁺: Q3_invoice_draft.pdf (0.91)</text>

            <line x1="170" y1="118" x2="122" y2="170" stroke="#fb7185" stroke-width="2.2"/>
            <circle cx="122" cy="170" r="6" fill="#fb7185"/>
            <text x="26" y="186" fill="#fb7185" font-size="10">d⁻: Q2_invoice_draft.pdf (0.42)</text>

            <rect x="424" y="48" width="188" height="132" rx="10" fill="#182430" stroke="#334155"/>
            <text x="440" y="72" fill="#f8fafc" font-size="11" font-weight="700">Why Hard Negatives?</text>
            <text x="440" y="94" fill="#94a3b8" font-size="10">Random negs give near-zero</text>
            <text x="440" y="109" fill="#94a3b8" font-size="10">gradient — model stays lazy.</text>
            <text x="440" y="132" fill="#4ade80" font-size="10" font-weight="700">Hard negs force fine</text>
            <text x="440" y="147" fill="#4ade80" font-size="10" font-weight="700">discrimination (Q2 vs Q3)</text>
            <text x="440" y="168" fill="#fbbf24" font-size="9.5">1.05M trainable MPNet params</text>
          </svg>`
        }
      },
      {
        title: "Turn a Knob: Confidence Temperature & Abstention Gate",
        caption: "Drag the temperature slider to see how logits over the 74 templates sharpen or flatten — and when MFlash must abstain and ask the user.",
        narration: "A classifier that always picks its top template is dangerous when a user says something ambiguous like 'clean up Q3.' Watch what happens when we adjust softmax temperature over the top candidate templates. At low temperature, the distribution sharpens sharply around the highest logit — great for decisive routing when the logit margin is wide. At higher temperature, probability spreads out across competing templates like 'move', 'rename', and 'reversible trash.' In MFlash, we calibrate temperature on a held-out set and enforce an abstention threshold: if the top template probability falls below our cutoff or the margin to runner-up is too narrow, MFlash never guesses — it surfaces a disambiguation prompt.",
        visual: {
          type: "bars",
          title: "74-Template Classifier Softmax Probabilities (Interactive T)",
          unit: "%",
          interactive: {
            label: "Softmax Temperature (T)",
            min: 0.3,
            max: 2.0,
            step: 0.1,
            value: 0.8,
            suffix: "",
            mode: "softmax_temp"
          },
          items: [
            { label: "#14 file.rename", value: 78, logit: 3.6, color: "#4ade80", note: "Top template" },
            { label: "#12 file.move", value: 14, logit: 2.2, color: "#38bdf8", note: "Near-miss op" },
            { label: "#19 file.trash", value: 5, logit: 1.4, color: "#fbbf24", note: "Reversible trash" },
            { label: "#41 notes.search", value: 3, logit: 0.8, color: "#a78bfa", note: "Other adapter" }
          ]
        }
      },
      {
        title: "Interview Defense & Failure Mode: Stale State & Path Collisions",
        caption: "How to defend small specialist models in an interview — and the exact failure mode you must test before shipping file actions.",
        narration: "When an interviewer asks, 'Why build a 290,890-parameter classifier and a 1.05-million-parameter MPNet ranker instead of calling GPT-4?' lead with engineering trade-offs: deterministic latency, zero cloud egress for private files, isolated capability adapters that prevent skill interference, and verifiable safety boundaries. Then proactively name the sharpest failure mode: stale-state mutation and path traversal. Suppose the user asks to rename a file, and a background sync modifies that file 200 milliseconds later, or a malicious filename contains '../' segments. Because every MFlash file operation binds to the observed SHA-256 hash, validates canonical paths against an allowlist, and logs to SQLite WAL before execution, stale-state rejection aborts safely and collision-safe undo restores any reversible action.",
        visual: {
          type: "spotlight",
          icon: "🛡️",
          headline: "Interview Defense: Model = Proposer, Runtime = Authority",
          metrics: [
            { value: "290,890", label: "Classifier params (74 templates)", color: "#38bdf8" },
            { value: "1.05M", label: "Trainable MPNet ranker params", color: "#a78bfa" },
            { value: "4 + 5", label: "4 adapters · 5 verified file ops", color: "#4ade80" }
          ],
          chips: [
            "Test: SHA-256 mismatch aborts stale write",
            "Test: ../ traversal rejected by canonical path check",
            "Test: Crash mid-op replays cleanly via SQLite WAL"
          ]
        }
      }
    ]
  },

  /* =========================================================================
   * INTERVIEW 38 — NoteEchoes: On-Device Local Models, rsLoRA & Crash Recovery
   * ========================================================================= */
  {
    id: "38",
    orbitLesson: null,
    orbitInterview: "1",
    category: "interview",
    part: "Interview · Resume",
    badge: "Interview 38",
    accent: "#4ade80",
    duration: "~4 min",
    title: "NoteEchoes: On-Device Local Models, rsLoRA & Crash Recovery",
    summary: "Inside the 3-language Flutter/Dart/Swift + Qwen3 + SQLite iOS architecture: Whisper ANE & OCR ingestion, why NF4 dequantized merge fixed eval gates, crash recovery, and honestly defending synthetic vs live metrics.",
    scenes: [
      {
        title: "The Problem: Private Mobile AI Under iOS Memory & Crash Limits",
        caption: "Running voice transcription, OCR, retrieval, and an LLM offline on an iPhone means fighting iOS Jetsam memory kills, cold restarts, and battery drain.",
        narration: "NoteEchoes is a local-first, multilingual iOS assistant for voice memos, screenshots, and notes. Why not just call a cloud API? Because users speak private thoughts offline on flights and expect instant sub-second responses with zero cloud subscription or data egress. But moving AI onto an iPhone exposes brutal constraints. iOS Jetsam silently kills any app that spikes memory too high — especially if Whisper audio transcription and a Qwen3 language model fight over the same unified RAM. Worse, if the user locks the phone mid-action or the OS terminates the process, an uncheckpointed write leaves corrupted notes or duplicate calendar reminders.",
        visual: {
          type: "compare",
          left: {
            title: "Naive Mobile AI Wrapper",
            badge: "Breaks Offline",
            color: "#fb7185",
            points: [
              "Uploads private voice notes & screenshots to cloud APIs",
              "Loads Whisper + LLM simultaneously → iOS Jetsam OOM kill",
              "Direct NF4 + LoRA merge causes quantization drift & eval failures",
              "No transactional recovery if app crashes mid-tool-execution"
            ]
          },
          right: {
            title: "NoteEchoes Local-First Stack",
            badge: "Private & Durable",
            color: "#4ade80",
            points: [
              "3-language stack: Flutter/Dart UI + Swift native + SQLite",
              "Whisper on Apple Neural Engine (ANE) + Vision OCR + Qwen3",
              "rsLoRA + FP16 dequantized merge passes strict eval gates",
              "SQLite WAL + transactional state machine for crash recovery"
            ]
          }
        }
      },
      {
        title: "The Breakthrough: 3-Language Orchestration + Unified Memory",
        caption: "Dart orchestrates UI and retrieval, Swift bridges Apple Silicon's ANE & Metal GPU with zero-copy UMA, and SQLite grounds every answer.",
        narration: "Notice how each of the three languages in NoteEchoes owns one sharp boundary. Flutter and Dart drive the cross-platform UI, state orchestration, and typed action envelope parsing. Swift lives right on the metal: it invokes Apple Vision OCR for screenshots, runs Whisper on the Apple Neural Engine so the GPU stays cool, and hosts the quantized Qwen3 model over Apple Silicon's Unified Memory Architecture — meaning CPU, GPU, and ANE share physical LPDDR5 RAM without slow PCIe copies. Finally, SQLite acts as both the retrieval index and the durable source of truth: every Qwen3 answer is grounded in retrieved local chunks, and every pending action is journaled before iOS EventKit is ever touched.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 220" role="img" aria-label="NoteEchoes 3-language Flutter Dart Swift SQLite local architecture">
            <rect x="10" y="10" width="620" height="200" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="28" y="34" fill="#94a3b8" font-size="11" font-weight="700">NOTEECHOES: 3-LANGUAGE LOCAL-FIRST PIPELINE (APPLE SILICON UMA)</text>

            <rect x="24" y="50" width="164" height="142" rx="10" fill="#182430" stroke="#38bdf8" stroke-width="1.6"/>
            <text x="106" y="72" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Flutter / Dart</text>
            <text x="106" y="94" text-anchor="middle" fill="#f8fafc" font-size="10">• Multilingual UI</text>
            <text x="106" y="114" text-anchor="middle" fill="#f8fafc" font-size="10">• Typed JSON parser</text>
            <text x="106" y="134" text-anchor="middle" fill="#f8fafc" font-size="10">• Confirmation modal</text>
            <text x="106" y="154" text-anchor="middle" fill="#94a3b8" font-size="9.5">Zero direct OS mutation</text>
            <text x="106" y="176" text-anchor="middle" fill="#38bdf8" font-size="9.5">MethodChannel ↔</text>

            <path class="v-dash" d="M 188 120 L 222 120" stroke="#4ade80" stroke-width="2.2" stroke-dasharray="5 3" fill="none"/>

            <rect x="222" y="50" width="186" height="142" rx="10" fill="#182430" stroke="#4ade80" stroke-width="1.6"/>
            <text x="315" y="72" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="700">Swift Native Bridge</text>
            <rect x="236" y="84" width="158" height="28" rx="6" fill="#0f172a" stroke="#a78bfa"/>
            <text x="315" y="102" text-anchor="middle" fill="#a78bfa" font-size="9.8" font-weight="700">Whisper ANE + Vision OCR</text>
            <rect class="v-pulse" x="236" y="120" width="158" height="28" rx="6" fill="#0f172a" stroke="#4ade80"/>
            <text x="315" y="138" text-anchor="middle" fill="#4ade80" font-size="9.8" font-weight="700">Qwen3 Local (rsLoRA)</text>
            <text x="315" y="170" text-anchor="middle" fill="#94a3b8" font-size="9.5">Zero-copy LPDDR5 UMA</text>

            <path class="v-dash" d="M 408 120 L 442 120" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="5 3" fill="none"/>

            <rect x="442" y="50" width="174" height="142" rx="10" fill="#182430" stroke="#fbbf24" stroke-width="1.6"/>
            <text x="529" y="72" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">SQLite Local Store</text>
            <text x="529" y="96" text-anchor="middle" fill="#f8fafc" font-size="10">• Grounded chunks/FTS</text>
            <text x="529" y="116" text-anchor="middle" fill="#f8fafc" font-size="10">• WAL crash recovery</text>
            <text x="529" y="136" text-anchor="middle" fill="#f8fafc" font-size="10">• Action state ledger</text>
            <text x="529" y="160" text-anchor="middle" fill="#4ade80" font-size="9.5" font-weight="700">Survives Jetsam OOM</text>
            <text x="529" y="176" text-anchor="middle" fill="#94a3b8" font-size="9">Resumes cleanly on launch</text>
          </svg>`
        }
      },
      {
        title: "Worked Trace: Why NF4 Dequantized Merge Fixed Eval Gates",
        caption: "Merging a fine-tuned rsLoRA adapter directly into 4-bit quantized weights injects rounding error; dequantizing to FP16 first saved our accuracy.",
        narration: "Here is a subtle production bug that interviewers love to hear because it proves real hands-on training experience. We fine-tuned Qwen3 using QLoRA with rank-stabilized LoRA scaling, or rsLoRA, so higher ranks wouldn't wash out gradients. When we initially tried merging the trained adapter directly into the 4-bit NF4 base weights, our structured-action eval gate dropped sharply. Why? Because adding a high-precision float update directly onto a coarse 4-bit grid causes double quantization rounding — tiny subtle weight shifts that govern JSON key formatting get snapped to the wrong bucket! The fix: dequantize the base model back to clean FP16, perform the exact matrix addition W_merged = W_fp16 + scale * B * A, verify against the eval gate, and only then re-quantize cleanly for on-device export.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 210" role="img" aria-label="Comparing broken direct NF4 merge versus clean FP16 dequantized merge">
            <rect x="10" y="10" width="620" height="190" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>

            <text x="28" y="36" fill="#fb7185" font-size="11" font-weight="700">BROKEN: Direct Merge on 4-Bit NF4 Grid (Double Quantization Drift)</text>
            <rect x="28" y="48" width="130" height="34" rx="6" fill="#182430" stroke="#fb7185"/>
            <text x="93" y="69" text-anchor="middle" fill="#f8fafc" font-size="10">W_NF4 (coarse)</text>
            <text x="174" y="70" text-anchor="middle" fill="#fb7185" font-size="14" font-weight="700">+</text>
            <rect x="190" y="48" width="126" height="34" rx="6" fill="#182430" stroke="#a78bfa"/>
            <text x="253" y="69" text-anchor="middle" fill="#f8fafc" font-size="10">rsLoRA (ΔW)</text>
            <path class="v-dash" d="M 316 65 L 360 65" stroke="#fb7185" stroke-width="2" stroke-dasharray="5 3" fill="none"/>
            <rect x="360" y="48" width="250" height="34" rx="6" fill="#2b1218" stroke="#fb7185"/>
            <text x="485" y="69" text-anchor="middle" fill="#fb7185" font-size="10" font-weight="700">Rounding distortion → Eval Gate FAIL</text>

            <text x="28" y="114" fill="#4ade80" font-size="11" font-weight="700">FIXED: Dequantize to FP16 → Exact rsLoRA Merge → Clean Export Quant</text>
            <rect x="28" y="126" width="118" height="38" rx="6" fill="#182430" stroke="#38bdf8"/>
            <text x="87" y="149" text-anchor="middle" fill="#38bdf8" font-size="10">W_FP16 Base</text>
            <text x="160" y="150" text-anchor="middle" fill="#4ade80" font-size="14" font-weight="700">+</text>
            <rect x="174" y="126" width="118" height="38" rx="6" fill="#182430" stroke="#a78bfa"/>
            <text x="233" y="149" text-anchor="middle" fill="#a78bfa" font-size="10">(α/√r) · B·A</text>
            <path class="v-dash" d="M 292 145 L 332 145" stroke="#4ade80" stroke-width="2" stroke-dasharray="5 3" fill="none"/>
            <rect x="332" y="126" width="114" height="38" rx="6" fill="#182430" stroke="#fbbf24"/>
            <text x="389" y="149" text-anchor="middle" fill="#fbbf24" font-size="10">Exact W_merged</text>
            <path class="v-dash" d="M 446 145 L 478 145" stroke="#4ade80" stroke-width="2" stroke-dasharray="5 3" fill="none"/>
            <rect class="v-pulse" x="478" y="126" width="132" height="38" rx="6" fill="#0f291e" stroke="#4ade80" stroke-width="1.6"/>
            <text x="544" y="149" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">Re-Quant → PASS</text>

            <text x="28" y="186" fill="#94a3b8" font-size="9.5">Result on 1,080 synthetic eval cases: 100% schema validity and 96.3% exact action-field match.</text>
          </svg>`
        }
      },
      {
        title: "The Math Made Intuitive: Why rsLoRA Scales by √r Instead of r",
        caption: "Standard LoRA divides by r, shrinking updates to zero at larger ranks; rsLoRA divides by √r to keep update variance stable.",
        narration: "Why did we use rsLoRA instead of vanilla LoRA? In vanilla LoRA, the low-rank update B times A is scaled by alpha divided by r. That works fine at tiny ranks like r equals 4, but if you increase r to 16 or 64 to capture richer multilingual extraction patterns, dividing by r shrinks the update's magnitude too aggressively and stalls learning! Rank-Stabilized LoRA, or rsLoRA, proves from random matrix variance that the standard deviation of the product B times A grows with the square root of r, not r itself. So dividing by the square root of r keeps the update scale constant across ranks. For example, with alpha equals 16 and rank r equals 16, standard LoRA scales by 16/16 = 1.0, whereas rsLoRA scales by 16/4 = 4.0 — preserving healthy gradient flow.",
        formula: "W_{\\text{merged}} = W_{\\text{FP16}} + \\frac{\\alpha}{\\sqrt{r}} \\, B A",
        formulaNote: "W_FP16 = dequantized base weight matrix, B ∈ R^(d×r) and A ∈ R^(r×k) = trainable low-rank adapters, r = rank, α = scaling constant. With α=16, r=16: α/√r = 16/4 = 4.0 (stable variance vs standard α/r = 1.0).",
        visual: {
          type: "matrix",
          left: {
            label: "W_FP16 (Base)",
            shape: "d × k (frozen)",
            rows: [
              ["0.42", "-0.18"],
              ["0.09", "0.65"]
            ]
          },
          op: "+ (α/√r) B·A =",
          right: {
            label: "rsLoRA ΔW",
            shape: "scale = 4.0",
            rows: [
              ["+0.03", "+0.05"],
              ["-0.02", "+0.01"]
            ]
          },
          result: {
            label: "W_merged",
            shape: "Exact FP16",
            rows: [
              ["0.45", "-0.13"],
              ["0.07", "0.66"]
            ]
          }
        }
      },
      {
        title: "Turn a Knob: On-Device Memory Budget vs Quantization Bits",
        caption: "Slide the quantization precision to see how Qwen3's static weight footprint fits inside an iPhone's tight Jetsam RAM ceiling alongside Whisper ANE.",
        narration: "On a server GPU with 80 gigabytes of VRAM, a few extra gigabytes barely register. On an iPhone, every hundred megabytes decides whether iOS Jetsam terminates your app in the background. Drag the bits-per-weight slider to see the memory budget shift in real time. At 16-bit FP16, even a compact 0.6B or 1.7B model eats a huge slice of the app's Jetsam allowance once you add KV cache, Swift runtime, and Flutter's Skia/Impeller frame buffers. Dropping to 4-bit or 8-bit export quantization slashes static weight RAM by 2 to 4 times and speeds up memory-bandwidth-bound single-user decoding — letting NoteEchoes stay snappy and cold-start cleanly.",
        visual: {
          type: "bars",
          title: "On-Device Weight Memory Footprint by Precision (Interactive)",
          unit: "GB",
          interactive: {
            label: "Quantization Bits per Weight",
            min: 4,
            max: 16,
            step: 4,
            value: 4,
            suffix: "-bit",
            mode: "quant_gb"
          },
          items: [
            { label: "Qwen3-0.6B (Edge)", value: 0.35, paramsB: 0.6, color: "#4ade80", note: "Mobile safe" },
            { label: "Qwen3-1.7B (Pro)", value: 0.95, paramsB: 1.7, color: "#38bdf8", note: "Tight on 6GB iPhone" },
            { label: "Qwen3-4B (Mac)", value: 2.2, paramsB: 4.0, color: "#fbbf24", note: "MacBook / iPad Pro" }
          ]
        }
      },
      {
        title: "Interview Defense: Honestly Scoping Synthetic Eval vs Live Traffic",
        caption: "Senior engineers earn trust by stating exact eval boundaries: 96.3% exact match & 100% schema validity on 1,080 synthetic cases — NOT live production traffic.",
        narration: "Here is the single most important interview defense for NoteEchoes. Your numbers are strong: 96.3% action-field exact match and 100% JSON schema validity across 1,080 synthetic evaluation cases. A junior candidate blurs that into '96% accuracy in production.' A senior candidate draws a sharp line: those 1,080 cases prove deterministic schema conformance and field extraction on our controlled multilingual synthetic suite — they do NOT automatically prove identical accuracy on noisy, code-switched live user speech. Pair that honesty with two concrete tests you run next: a Jetsam stress test running Whisper ANE plus Qwen3 under memory pressure to verify SQLite WAL crash recovery, and an out-of-distribution colloquial voice benchmark.",
        visual: {
          type: "spotlight",
          icon: "📱",
          headline: "Honest Evidence Scope: Synthetic Gate ≠ Live Distribution",
          metrics: [
            { value: "96.3%", label: "Action-field exact match (1,080 synth)", color: "#4ade80" },
            { value: "100%", label: "JSON schema validity (1,080 synth)", color: "#38bdf8" },
            { value: "3 Langs", label: "Dart · Swift · SQLite WAL recovery", color: "#fbbf24" }
          ],
          chips: [
            "Scope: 1,080 synthetic eval cases (distinct from live traffic)",
            "Failure to test: iOS Jetsam kill mid-action + WAL replay",
            "Failure to test: Code-switched noisy speech OOD drift"
          ]
        }
      }
    ]
  },

  /* =========================================================================
   * INTERVIEW 39 — Agentic RAG: LangGraph State, Self-Correcting Search & Ragas
   * ========================================================================= */
  {
    id: "39",
    orbitLesson: null,
    orbitInterview: "2",
    category: "interview",
    part: "Interview · Resume",
    badge: "Interview 39",
    accent: "#a78bfa",
    duration: "~4 min",
    title: "Agentic RAG: LangGraph State, Self-Correcting Search & Ragas",
    summary: "Why linear RAG breaks on ambiguous queries, how LangGraph models a bounded self-correcting retrieval loop, how FastAPI + Pinecone async cuts latency, and how Ragas Faithfulness & Context Recall measure real quality.",
    scenes: [
      {
        title: "The Problem: Why Linear RAG Fails on Ambiguous Queries",
        caption: "Standard one-shot RAG blindly stuffs whatever top-K chunks came back into the prompt — if retrieval missed, the LLM hallucinates with confidence.",
        narration: "Standard linear RAG is a straight conveyor belt: embed the user's question, grab the top-K chunks from a vector database, stuff them into a prompt, and generate an answer. That works for clean textbook questions, but it collapses on real-world codebase and enterprise queries. Suppose a user asks, 'Why did the auth retry fail after the migration?' The codebase calls it `token_refresh_backoff` and `v2_schema_cutover`, not 'auth retry.' Linear RAG fetches irrelevant chunks that happen to contain the word 'retry,' passes garbage into the LLM, and gets back a fluent, plausible hallucination. Without a feedback loop to grade retrieved evidence and rewrite the query, linear RAG has no way to recover from a bad first search.",
        visual: {
          type: "compare",
          left: {
            title: "Linear One-Shot RAG",
            badge: "Blind Conveyor Belt",
            color: "#fb7185",
            points: [
              "Single retrieval pass — no relevance check on chunks",
              "Vocabulary mismatch ('auth retry' vs 'token_refresh') misses docs",
              "Stuffs noisy chunks into prompt → confident hallucinations",
              "No clean abstention path when corpus lacks the answer"
            ]
          },
          right: {
            title: "LangGraph Agentic RAG",
            badge: "Self-Correcting Loop",
            color: "#a78bfa",
            points: [
              "Typed state graph: Retrieve → Grade → Rewrite → Re-retrieve",
              "Relevance grader filters bad chunks before generation",
              "Bounded max_retries prevents runaway token/latency loops",
              "FastAPI + Pinecone async I/O + Ragas Faithfulness/Recall"
            ]
          }
        }
      },
      {
        title: "The Breakthrough: LangGraph Cyclical State & Bounded Retries",
        caption: "Watch the LangGraph state machine inspect retrieved chunks, loop back to rewrite weak queries, and halt cleanly when max_retries is reached.",
        narration: "LangGraph turns RAG from a brittle one-way pipe into a cyclical, inspectable state machine. Every request carries a typed state object: the original question, the current rewritten query, retrieved documents, relevance grades, and a retry counter. After `retrieve` pulls candidates from Pinecone, a lightweight `grade_relevance` node scores whether the chunks actually contain evidence to answer the question. If enough relevant chunks pass, the conditional router sends state straight to `generate`. If not — and `retries < max_retries` — the router loops to `rewrite_query`, expanding technical synonyms and re-querying Pinecone. Crucially, if retries hit the cap without finding evidence, the graph exits to a grounded abstention instead of hallucinating.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 220" role="img" aria-label="LangGraph self-correcting RAG state loop with conditional router and retry guard">
            <rect x="10" y="10" width="620" height="200" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="28" y="34" fill="#94a3b8" font-size="11" font-weight="700">LANGGRAPH STATE MACHINE: SELF-CORRECTING RETRIEVAL LOOP</text>

            <rect x="26" y="74" width="108" height="44" rx="9" fill="#182430" stroke="#38bdf8" stroke-width="1.6"/>
            <text x="80" y="94" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">1. Retrieve</text>
            <text x="80" y="109" text-anchor="middle" fill="#94a3b8" font-size="9">Async Pinecone</text>

            <path class="v-dash" d="M 134 96 L 176 96" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 3" fill="none"/>

            <rect x="176" y="74" width="118" height="44" rx="9" fill="#182430" stroke="#a78bfa" stroke-width="1.6"/>
            <text x="235" y="94" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">2. Grade Docs</text>
            <text x="235" y="109" text-anchor="middle" fill="#94a3b8" font-size="9">Relevance check</text>

            <path class="v-dash" d="M 294 96 L 336 96" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 3" fill="none"/>

            <polygon points="384,66 432,96 384,126 336,96" fill="#182430" stroke="#fbbf24" stroke-width="1.8"/>
            <text x="384" y="94" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="700">Relevant?</text>
            <text x="384" y="107" text-anchor="middle" fill="#94a3b8" font-size="8.5">or max=2</text>

            <path class="v-dash" d="M 432 96 L 484 96" stroke="#4ade80" stroke-width="2.2" stroke-dasharray="5 3" fill="none"/>
            <text x="458" y="88" text-anchor="middle" fill="#4ade80" font-size="9.5" font-weight="700">YES</text>

            <rect class="v-pulse" x="484" y="74" width="126" height="44" rx="9" fill="#0f291e" stroke="#4ade80" stroke-width="1.8"/>
            <text x="547" y="94" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">3. Generate</text>
            <text x="547" y="109" text-anchor="middle" fill="#94a3b8" font-size="9">Cited / Abstain</text>

            <path class="v-dash" d="M 384 126 L 384 168 L 288 168" stroke="#fb7185" stroke-width="2" stroke-dasharray="5 3" fill="none"/>
            <text x="352" y="156" fill="#fb7185" font-size="9.5" font-weight="700">NO (retries &lt; 2)</text>

            <rect x="148" y="148" width="140" height="40" rx="9" fill="#2b1218" stroke="#fb7185" stroke-width="1.6"/>
            <text x="218" y="166" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">Rewrite Query</text>
            <text x="218" y="180" text-anchor="middle" fill="#cbd5e1" font-size="9">retries += 1 · expand terms</text>

            <path class="v-dash" d="M 148 168 L 80 168 L 80 118" stroke="#fb7185" stroke-width="2" stroke-dasharray="5 3" fill="none"/>

            <rect x="444" y="150" width="166" height="38" rx="8" fill="#111827" stroke="#334155"/>
            <text x="527" y="166" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-weight="700">Typed GraphState</text>
            <text x="527" y="180" text-anchor="middle" fill="#94a3b8" font-size="8.5">{query, docs[], grades[], retries}</text>
          </svg>`
        }
      },
      {
        title: "Worked Trace: FastAPI + Pinecone Async Retrieval Cutting Latency",
        caption: "Running embedding calls, Pinecone vector lookups, and document grading over async non-blocking I/O keeps tail latency low even on retries.",
        narration: "Adding a self-correcting loop sounds great until you look at p95 latency. If every step blocks a synchronous Python thread, two retrieval hops can easily stall for five seconds under concurrent users. That is why we built the serving layer with FastAPI and asynchronous Pinecone clients. When a request hits FastAPI's event loop, embedding generation and Pinecone metadata-filtered vector queries execute via non-blocking `asyncio` coroutines with pooled HTTP connections. Even better, when the grader checks 5 retrieved chunks, we fan out the grading calls concurrently with `asyncio.gather` instead of grading chunk-by-chunk sequentially — slashing grading time from 5× serial latency down to 1× parallel latency.",
        visual: {
          type: "flow",
          packet: "Async Request",
          nodes: [
            { icon: "⚡", label: "FastAPI Async", sub: "Non-blocking event loop", color: "#38bdf8" },
            { icon: "🌲", label: "Pinecone Index", sub: "Pooled ANN + filter", color: "#a78bfa" },
            { icon: "🔀", label: "gather() Grader", sub: "5 chunks in parallel", color: "#fbbf24" },
            { icon: "✅", label: "Grounded Answer", sub: "Low p95 + citations", color: "#4ade80" }
          ]
        }
      },
      {
        title: "The Math Made Intuitive: Ragas Faithfulness & Context Recall",
        caption: "Vibes don't ship RAG. Ragas decomposes answers into atomic claims to separate retrieval misses from generator hallucinations.",
        narration: "How do you prove to an interviewer that your LangGraph loop actually improved quality instead of just burning extra tokens? You evaluate retrieval and generation separately using Ragas. First, Faithfulness catches hallucinations: break the generated answer into atomic factual claims, and count what fraction are strictly supported by the retrieved context. If the model makes 5 claims and 4 are backed by retrieved chunks while 1 is invented, Faithfulness is 4 divided by 5, or 0.80. Second, Context Recall catches retrieval misses: take the ground-truth reference answer's claims and measure what fraction appear in the retrieved chunks. If 9 of 10 ground-truth facts were retrieved, Context Recall is 0.90. Low Recall points straight to chunking or query rewriting; low Faithfulness points straight to generation prompting.",
        formula: "\\text{Faithfulness} = \\frac{|C_{\\text{supported}}|}{|C_{\\text{total}}|}, \\qquad \\text{Context Recall} = \\frac{|G_{\\text{in context}}|}{|G_{\\text{total}}|}",
        formulaNote: "C_supported = generated claims entailed by retrieved chunks; C_total = all claims in the answer (e.g., 4/5 = 0.80). G_in context = ground-truth claims found in retrieved context; G_total = total ground-truth claims (e.g., 9/10 = 0.90).",
        visual: {
          type: "bars",
          title: "Linear RAG vs LangGraph Self-Correcting RAG (Ragas Diagnostics)",
          unit: "%",
          max: 100,
          items: [
            { label: "Linear Context Recall", value: 68, color: "#fb7185", note: "Misses synonym queries" },
            { label: "Agentic Context Recall", value: 90, color: "#4ade80", note: "+22% via query rewrite" },
            { label: "Linear Faithfulness", value: 74, color: "#fbbf24", note: "Noisy chunks → drift" },
            { label: "Agentic Faithfulness", value: 92, color: "#a78bfa", note: "Irrelevant docs filtered" }
          ]
        }
      },
      {
        title: "Tradeoff & Knob: Max Retry Depth vs Tail Latency & Cost",
        caption: "One rewrite rescues most vocabulary mismatches; five rewrites burn latency and risk hallucinating from weak tangential chunks.",
        narration: "Every agentic loop has a sharp latency-versus-recall knob: `max_retries`. At zero retries, you have fast linear RAG, but recall suffers whenever the user's phrasing doesn't match the corpus. Raising `max_retries` to 1 or 2 captures the big jump in Context Recall because one synonym-expanded rewrite usually locates the missing module or policy. Pushing `max_retries` to 4 or 5 hits diminishing returns: p95 latency climbs linearly, token cost triples, and worse, an overly eager rewriter can drift so far from the original intent that it pulls loosely related text and fabricates an answer. Bounding the graph at 2 retries with an explicit abstention edge hits the sweet spot.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 210" role="img" aria-label="Tradeoff curve between max retries, context recall, and p95 latency">
            <rect x="10" y="10" width="620" height="190" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="28" y="34" fill="#94a3b8" font-size="11" font-weight="700">BOUNDED LOOP TRADEOFF: MAX RETRIES VS RECALL &amp; P95 LATENCY</text>

            <line x1="64" y1="168" x2="430" y2="168" stroke="#475569" stroke-width="1.5"/>
            <line x1="64" y1="54" x2="64" y2="168" stroke="#475569" stroke-width="1.5"/>

            <rect x="180" y="54" width="90" height="114" fill="#4ade80" fill-opacity="0.09" stroke="#4ade80" stroke-dasharray="4 3"/>
            <text x="225" y="68" text-anchor="middle" fill="#4ade80" font-size="9.5" font-weight="700">Sweet Spot (1-2)</text>

            <path d="M 80 132 Q 160 78 240 72 T 410 68" fill="none" stroke="#4ade80" stroke-width="2.6"/>
            <text x="366" y="62" fill="#4ade80" font-size="10" font-weight="700">Context Recall</text>

            <path d="M 80 154 L 160 138 L 240 118 L 325 94 L 410 64" fill="none" stroke="#fb7185" stroke-width="2.4" stroke-dasharray="6 3"/>
            <text x="358" y="106" fill="#fb7185" font-size="10" font-weight="700">p95 Latency</text>

            <text x="80" y="184" text-anchor="middle" fill="#94a3b8" font-size="9.5">0</text>
            <text x="160" y="184" text-anchor="middle" fill="#94a3b8" font-size="9.5">1</text>
            <text x="240" y="184" text-anchor="middle" fill="#4ade80" font-size="9.5" font-weight="700">2</text>
            <text x="325" y="184" text-anchor="middle" fill="#94a3b8" font-size="9.5">3</text>
            <text x="410" y="184" text-anchor="middle" fill="#94a3b8" font-size="9.5">4 retries</text>

            <rect x="452" y="56" width="160" height="116" rx="10" fill="#182430" stroke="#334155"/>
            <text x="466" y="78" fill="#f8fafc" font-size="10.5" font-weight="700">Guardrails</text>
            <text x="466" y="98" fill="#4ade80" font-size="9.5">• max_retries = 2</text>
            <text x="466" y="116" fill="#38bdf8" font-size="9.5">• Per-hop timeout</text>
            <text x="466" y="134" fill="#fbbf24" font-size="9.5">• Token budget cap</text>
            <text x="466" y="152" fill="#fb7185" font-size="9.5">• Abstain if empty</text>
          </svg>`
        }
      },
      {
        title: "Interview Defense & Failure Mode: Unanswerable Queries & Infinite Loops",
        caption: "Prove you understand production agent reliability by testing what happens when the knowledge base truly does not contain the answer.",
        narration: "In an interview, anyone can draw boxes for LangGraph and Pinecone. What separates a production AI engineer is explaining the failure modes. Name this one immediately: an unanswerable query where the corpus genuinely lacks the fact. Without a strict retry counter and abstention branch, a self-correcting RAG graph either loops forever burning API dollars or rewrites the query until it hallucinates from loosely related chunks. Show how you test it: include a negative test slice of unanswerable questions in your Ragas suite, verify the graph terminates cleanly at `max_retries` with an explicit 'not found in indexed sources' response, and log every hop's latency and grader score for observability.",
        visual: {
          type: "spotlight",
          icon: "🔄",
          headline: "Interview Defense: Bounded Self-Correction + Ragas Telemetry",
          metrics: [
            { value: "≤ 2 Hops", label: "Hard LangGraph retry cap", color: "#a78bfa" },
            { value: "Async I/O", label: "FastAPI + Pinecone gather()", color: "#38bdf8" },
            { value: "2 Metrics", label: "Faithfulness & Context Recall", color: "#4ade80" }
          ],
          chips: [
            "Failure to test: Unanswerable query → clean abstention",
            "Failure to test: Grader judge drift → spot-check human labels",
            "Failure to test: Pinecone timeout → graceful circuit breaker"
          ]
        }
      }
    ]
  },

  /* =========================================================================
   * INTERVIEW 40 — Bank of America: Enterprise Extraction, MCP & Validation UI
   * ========================================================================= */
  {
    id: "40",
    orbitLesson: null,
    orbitInterview: "3",
    category: "interview",
    part: "Interview · Resume",
    badge: "Interview 40",
    accent: "#fbbf24",
    duration: "~4 min",
    title: "Bank of America: Enterprise Extraction, MCP & Validation UI",
    summary: "End-to-end financial document extraction: OCR + structured JSON + fine-tuning, React human-in-the-loop validation UI, MCP document retrieval, OpenText WebReports, Alteryx, Excel-to-JSON APIs, and defending efficiency claims.",
    scenes: [
      {
        title: "The Problem: Messy Financial PDFs & High-Stakes Silent Errors",
        caption: "Enterprise banking operations drown in scanned forms, tables, and spreadsheets — where a single misread digit can trigger compliance failures.",
        narration: "At an enterprise bank, critical data rarely arrives as clean API payloads. It arrives as multi-page scanned PDFs, dense financial tables, Excel workbooks, and legacy Content Server documents managed across OpenText WebReports and Alteryx pipelines. Historically, operations analysts manually read every page and re-keyed fields into downstream systems — slow, repetitive, and error-prone. Yet plugging a raw LLM directly into financial workflows is unacceptable: in banking, a confident 99%-formatted JSON payload with one swapped digit — turning $80,000 into $30,000 — is far worse than a slow manual process. The system has to combine automated extraction with deterministic validation and fast human verification.",
        visual: {
          type: "compare",
          left: {
            title: "Manual Keying OR Unchecked LLM",
            badge: "Slow or Risky",
            color: "#fb7185",
            points: [
              "Manual: analysts re-key every field from PDFs & Excel sheets",
              "Unchecked LLM: silent OCR digit swaps pass JSON schema checks",
              "Siloed tools: OpenText, Alteryx & Excel lack unified APIs",
              "Zero audit trail linking extracted JSON back to source page"
            ]
          },
          right: {
            title: "Enterprise HITL Extraction Pipeline",
            badge: "Auditable & Fast",
            color: "#fbbf24",
            points: [
              "OCR + fine-tuned structured JSON extraction + confidence scores",
              "React Validation UI highlights low-confidence fields side-by-side",
              "MCP document retrieval + OpenText WebReports + Alteryx",
              "Excel-to-JSON validation APIs enforce cross-field business rules"
            ]
          }
        }
      },
      {
        title: "The Breakthrough: End-to-End Extraction + MCP + Validation UI",
        caption: "Connect legacy enterprise repositories via MCP and APIs, extract structured JSON, and route only uncertain fields to analysts in React.",
        narration: "Look at how the full enterprise workflow fits together without ripping out battle-tested banking systems. First, documents are fetched through standardized MCP document-retrieval connectors alongside OpenText WebReports and Alteryx workflows. Second, an OCR and fine-tuned extraction pipeline converts unstructured PDFs and Excel sheets into strictly typed JSON, attaching per-field confidence scores and bounding-box coordinates. Third, our Excel-to-JSON validation APIs run deterministic business checks — like verifying subtotals equal line-item sums and dates fall in valid quarters. Finally, any field below the confidence threshold or failing a checksum lights up in a React human-in-the-loop validation UI so analysts verify exceptions in seconds instead of re-typing entire packets.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 220" role="img" aria-label="Enterprise Bank of America extraction pipeline with MCP, OCR, validation APIs, and React HITL UI">
            <rect x="10" y="10" width="620" height="200" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="28" y="34" fill="#94a3b8" font-size="11" font-weight="700">ENTERPRISE EXTRACTION &amp; HUMAN-IN-THE-LOOP VALIDATION ARCHITECTURE</text>

            <rect x="22" y="54" width="128" height="82" rx="9" fill="#182430" stroke="#38bdf8" stroke-width="1.6"/>
            <text x="86" y="74" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">1. Ingestion</text>
            <text x="86" y="92" text-anchor="middle" fill="#f8fafc" font-size="9.5">MCP Retrieval</text>
            <text x="86" y="107" text-anchor="middle" fill="#94a3b8" font-size="9">OpenText WebReports</text>
            <text x="86" y="122" text-anchor="middle" fill="#94a3b8" font-size="9">Alteryx · Excel</text>

            <path class="v-dash" d="M 150 95 L 176 95" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 3" fill="none"/>

            <rect x="176" y="54" width="132" height="82" rx="9" fill="#182430" stroke="#a78bfa" stroke-width="1.6"/>
            <text x="242" y="74" text-anchor="middle" fill="#a78bfa" font-size="10.5" font-weight="700">2. OCR + LLM</text>
            <text x="242" y="92" text-anchor="middle" fill="#f8fafc" font-size="9.5">Structured JSON</text>
            <text x="242" y="107" text-anchor="middle" fill="#94a3b8" font-size="9">Fine-tuned extraction</text>
            <text x="242" y="122" text-anchor="middle" fill="#94a3b8" font-size="9">Field conf + bbox</text>

            <path class="v-dash" d="M 308 95 L 334 95" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 3" fill="none"/>

            <rect x="334" y="54" width="132" height="82" rx="9" fill="#182430" stroke="#fbbf24" stroke-width="1.6"/>
            <text x="400" y="74" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">3. Validation API</text>
            <text x="400" y="92" text-anchor="middle" fill="#f8fafc" font-size="9.5">Excel → JSON rules</text>
            <text x="400" y="107" text-anchor="middle" fill="#94a3b8" font-size="9">Schema + checksums</text>
            <text x="400" y="122" text-anchor="middle" fill="#94a3b8" font-size="9">Route low-conf</text>

            <path class="v-dash" d="M 466 95 L 492 95" stroke="#4ade80" stroke-width="2" stroke-dasharray="5 3" fill="none"/>

            <rect class="v-pulse" x="492" y="54" width="124" height="82" rx="9" fill="#0f291e" stroke="#4ade80" stroke-width="1.8"/>
            <text x="554" y="74" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">4. React HITL UI</text>
            <text x="554" y="92" text-anchor="middle" fill="#f8fafc" font-size="9.5">Side-by-side PDF</text>
            <text x="554" y="107" text-anchor="middle" fill="#94a3b8" font-size="9">Analyst sign-off</text>
            <text x="554" y="122" text-anchor="middle" fill="#4ade80" font-size="9">Audit-logged write</text>

            <rect x="22" y="152" width="594" height="40" rx="8" fill="#111827" stroke="#334155"/>
            <text x="36" y="176" fill="#fbbf24" font-size="10" font-weight="700">Human-in-the-Loop Feedback:</text>
            <text x="206" y="176" fill="#cbd5e1" font-size="10">Analyst corrections flow back as gold labels to improve extraction &amp; eval regression suites.</text>
          </svg>`
        }
      },
      {
        title: "Worked Trace: From Scanned Invoice & Excel Sheet to Signed-Off JSON",
        caption: "Trace how a single packet moves through OCR, deterministic Excel-to-JSON reconciliation, and targeted React review.",
        narration: "Let's walk a single financial packet through the pipeline. First, MCP retrieval pulls the PDF attachment and companion Excel workbook from OpenText Content Server with the caller's existing RBAC permissions. Second, OCR plus our structured extractor outputs JSON: vendor name with 0.99 confidence, invoice date with 0.97 confidence, and total amount `$48,250.00` with 0.68 confidence because of a coffee smudge over the `8`. Third, our Excel-to-JSON validation API cross-checks the extracted total against the line-item sum `$43,250.00` and flags a `$5,000` mismatch. Instead of failing silently, the React Validation UI opens directly to page 2 with the smudged bounding box highlighted in amber; the analyst fixes `8` to `3` in four seconds and clicks Approve.",
        visual: {
          type: "timeline",
          steps: [
            { time: "Step 1", label: "MCP + OpenText Retrieval", status: "ok", detail: "Fetches PDF & Excel packet under caller RBAC scope; zero privilege escalation." },
            { time: "Step 2", label: "OCR + Structured JSON Extraction", status: "ok", detail: "Emits typed fields + per-field confidence + PDF bounding-box coordinates." },
            { time: "Step 3", label: "Excel-to-JSON Cross-Field Check", status: "fail", detail: "Line items sum to $43,250, extracted total $48,250 (conf 0.68) → flagged!" },
            { time: "Step 4", label: "React HITL UI Targeted Review", status: "gate", detail: "Analyst inspects amber-highlighted box, corrects 1 digit, signs off audit log." }
          ]
        }
      },
      {
        title: "The Math Made Intuitive: Quantifying Efficiency & Selective Automation",
        caption: "Efficiency gains come from shifting analysts from full manual re-keying to fast exception verification — measurable with a clear baseline.",
        narration: "How do you quantify an extraction efficiency gain mathematically instead of waving your hands? Start from expected analyst time per document. Suppose manual keying takes T_manual = 10 minutes per packet. With our pipeline, a fraction p_auto of clean documents pass both confidence and checksum gates and need near-zero keying, while the remaining 1 minus p_auto exception packets take T_verify = 3 minutes to review in the React HITL UI. Even conservatively, if 30% auto-pass and 70% take 3 minutes to verify, average time drops from 10 minutes to 0 + 0.7 times 3 = 2.1 minutes — or with mandatory spot-check review of 6 minutes versus 10 minutes, a clean 40% reduction. Notice every term has a measurable baseline and denominator.",
        formula: "\\text{Efficiency Gain} = \\frac{T_{\\text{baseline}} - T_{\\text{HITL}}}{T_{\\text{baseline}}}, \\qquad T_{\\text{HITL}} = p_{\\text{auto}} \\cdot T_{\\text{spot}} + (1 - p_{\\text{auto}}) \\cdot T_{\\text{verify}}",
        formulaNote: "T_baseline = measured manual processing time before automation; p_auto = share of fields/docs clearing confidence + checksum gates; T_spot = light audit time; T_verify = targeted React UI correction time. Example: (10 min − 6 min) / 10 min = 40% reduction.",
        visual: {
          type: "bars",
          title: "Field-Level Routing Breakdown (Selective Automation)",
          unit: "%",
          max: 100,
          items: [
            { label: "High-Conf + Checksum Pass", value: 78, color: "#4ade80", note: "Fast confirm / auto-fill" },
            { label: "Medium-Conf (Amber UI)", value: 16, color: "#fbbf24", note: "Targeted 1-click verify" },
            { label: "Rule Mismatch / Low-Conf", value: 6, color: "#fb7185", note: "Mandatory analyst edit" }
          ]
        }
      },
      {
        title: "Tradeoff & Knob: Auto-Accept Threshold vs Silent Financial Error",
        caption: "Lowering the confidence threshold saves analyst clicks today, but lets silent extraction errors slip into downstream ledgers.",
        narration: "Every enterprise HITL system balances one unforgiving knob: the confidence routing threshold. Push the threshold up toward 0.98, and almost zero bad fields slip past unreviewed — your precision is near 100%, but analysts have to click through more amber boxes, reducing throughput. Drop the threshold down to 0.70, and throughput looks great on a vanity dashboard, but silent OCR swaps start leaking into Alteryx and downstream reports. In financial services, the cost of a silent error is orders of magnitude higher than an extra five-second analyst click — so we keep strict thresholds on currency, account IDs, and dates, paired with deterministic cross-field checksums.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 205" role="img" aria-label="Confidence threshold tradeoff between analyst throughput and silent error risk">
            <rect x="10" y="10" width="620" height="185" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="28" y="34" fill="#94a3b8" font-size="11" font-weight="700">CONFIDENCE THRESHOLD KNOB: BANKING PRECISION VS REVIEW LOAD</text>

            <rect x="28" y="54" width="180" height="118" rx="10" fill="#2b1218" stroke="#fb7185" stroke-width="1.5"/>
            <text x="118" y="76" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">Too Low (τ = 0.70)</text>
            <text x="118" y="98" text-anchor="middle" fill="#f8fafc" font-size="10">High auto-accept rate</text>
            <text x="118" y="118" text-anchor="middle" fill="#fb7185" font-size="10" font-weight="700">Silent digit swaps leak!</text>
            <text x="118" y="140" text-anchor="middle" fill="#94a3b8" font-size="9">Unacceptable in banking</text>

            <rect class="v-pulse" x="230" y="54" width="180" height="118" rx="10" fill="#0f291e" stroke="#4ade80" stroke-width="1.8"/>
            <text x="320" y="76" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">Tiered (τ = 0.95 + Rules)</text>
            <text x="320" y="98" text-anchor="middle" fill="#f8fafc" font-size="10">Strict on $ &amp; dates</text>
            <text x="320" y="118" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">Checksums catch OCR bugs</text>
            <text x="320" y="140" text-anchor="middle" fill="#94a3b8" font-size="9">Fast React exception UI</text>

            <rect x="432" y="54" width="180" height="118" rx="10" fill="#182430" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="522" y="76" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Too High (τ = 0.999)</text>
            <text x="522" y="98" text-anchor="middle" fill="#f8fafc" font-size="10">Zero auto-accepts</text>
            <text x="522" y="118" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Alert fatigue for analysts</text>
            <text x="522" y="140" text-anchor="middle" fill="#94a3b8" font-size="9">Loses efficiency gains</text>
          </svg>`
        }
      },
      {
        title: "Interview Defense: Defending Efficiency Claims with Rigor",
        caption: "Never just say '40% faster' — anchor every enterprise metric with five pillars: metric, baseline, sample, time period, and personal contribution.",
        narration: "Whenever a resume cites an enterprise efficiency gain — like a 40% reduction in document review time — experienced interviewers immediately probe to see if the number is real or inflated. Nail this defense with the five-part evidence frame: first, state the exact metric (minutes per validated document or error rate); second, name the baseline (manual analyst keying before the pipeline); third, scope the sample (which document class and volume); fourth, note the time period; and fifth, cleanly separate your personal contribution — building the extraction/validation APIs, React HITL UI, MCP connectors, and fine-tuning contributions — from the broader team's rollout. Finally, name the #1 failure mode you test: a schema-valid JSON payload with a silent OCR digit swap caught only by cross-field reconciliation.",
        visual: {
          type: "spotlight",
          icon: "🏦",
          headline: "5-Part Metric Defense: Metric · Baseline · Sample · Period · Ownership",
          metrics: [
            { value: "HITL UI", label: "React side-by-side validation", color: "#fbbf24" },
            { value: "MCP + API", label: "OpenText · Alteryx · Excel→JSON", color: "#38bdf8" },
            { value: "Checksums", label: "Catches schema-valid OCR swaps", color: "#4ade80" }
          ],
          chips: [
            "Always separate personal contribution from team outcome",
            "Failure to test: Schema-valid JSON with swapped currency digit",
            "Failure to test: MCP connector leaking cross-tenant docs"
          ]
        }
      }
    ]
  },

  /* =========================================================================
   * INTERVIEW 41 — Sedin: 5 TB+ Daily Spark Pipelines, APIs & Classical NLP
   * ========================================================================= */
  {
    id: "41",
    orbitLesson: null,
    orbitInterview: "4",
    category: "interview",
    part: "Interview · Resume",
    badge: "Interview 41",
    accent: "#fb7185",
    duration: "~4 min",
    title: "Sedin: 5 TB+ Daily Spark Pipelines, APIs & Classical NLP",
    summary: "How Databricks/Spark/PySpark/SQL processes 5 TB+ daily (narrow vs wide transformations, shuffle bottlenecks, skew), how FastAPI/Django/Node.js serve consumers, and how TF-IDF + PageRank summarization is evaluated with ROUGE.",
    scenes: [
      {
        title: "The Problem: When 5 TB+ Daily Data Crushes Single-Node Scripts",
        caption: "A single pandas script or naive SQL join collapses at 5 terabytes a day — and even on Spark, one unoptimized shuffle can stall a whole cluster.",
        narration: "At Sedin, we built data and NLP pipelines processing over 5 terabytes of data every single day across Databricks, Apache Spark, PySpark, and SQL. Start from first principles: why can't you just run a Python script on a big virtual machine? Because 5 terabytes won't fit in RAM, and reading it serially from one disk takes hours before you even transform a row. Spark solves this by slicing data into thousands of partitions across distributed executor nodes. Yet moving to Spark introduces a brand-new trap: if you trigger unnecessary network shuffles or hit a skewed join key where one partition holds 80% of the data, 199 cluster cores sit idle while one executor crashes with an out-of-memory error.",
        visual: {
          type: "compare",
          left: {
            title: "Unoptimized Distributed Job",
            badge: "Shuffle & Skew Trap",
            color: "#fb7185",
            points: [
              "Wide shuffles copy terabytes across executor network links",
              "Hot-key skew: 1 straggler task runs 40 min while 199 cores idle",
              "Direct API queries against raw lakehouse → multi-second stalls",
              "Expensive LLM calls on millions of docs blow budget"
            ]
          },
          right: {
            title: "Tuned Spark + Serving + Classical NLP",
            badge: "5 TB+ Daily Scale",
            color: "#4ade80",
            points: [
              "Filter/project early (narrow ops) before any wide shuffle",
              "Broadcast Hash Joins + AQE + key salting eliminate skew",
              "Pre-aggregated serving tables behind FastAPI/Django/Node.js",
              "Fast TF-IDF + PageRank summarization scored with ROUGE"
            ]
          }
        }
      },
      {
        title: "The Breakthrough: Narrow vs Wide Transformations & Shuffle Boundaries",
        caption: "Narrow operations pipeline in memory with zero network traffic; wide operations force a full stage boundary and network shuffle.",
        narration: "To master Spark interviews, draw this distinction cleanly on the whiteboard. A narrow transformation — like `filter`, `select`, or `map` — computes each output partition from exactly one input partition. Spark fuses narrow steps into a single fast in-memory pipeline with zero network transfer. A wide transformation — like `groupBy`, `join`, or `repartition` — requires data from many partitions to meet on the same key. That creates a Stage Boundary: executors spill intermediate files to disk and shuffle terabytes across the network. At 5 TB per day, our golden rule is simple: push all filters and column pruning upstream before wide ops, and broadcast small dimension tables so large fact tables never shuffle at all.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 220" role="img" aria-label="Spark narrow transformation pipelining versus wide transformation network shuffle">
            <rect x="10" y="10" width="620" height="200" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="28" y="34" fill="#94a3b8" font-size="11" font-weight="700">APACHE SPARK EXECUTION: NARROW PIPELINE VS WIDE SHUFFLE</text>

            <rect x="24" y="48" width="276" height="148" rx="10" fill="#0f291e" fill-opacity="0.45" stroke="#4ade80" stroke-width="1.5"/>
            <text x="162" y="68" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">Narrow Ops (filter, map, select)</text>
            <text x="162" y="83" text-anchor="middle" fill="#94a3b8" font-size="9">1-to-1 partition · Zero network I/O</text>

            <rect x="44" y="96" width="54" height="22" rx="4" fill="#182430" stroke="#4ade80"/><text x="71" y="111" text-anchor="middle" fill="#f8fafc" font-size="9">Part 1</text>
            <path class="v-dash" d="M 98 107 L 204 107" stroke="#4ade80" stroke-width="2" stroke-dasharray="5 3" fill="none"/>
            <rect x="204" y="96" width="76" height="22" rx="4" fill="#182430" stroke="#4ade80"/><text x="242" y="111" text-anchor="middle" fill="#4ade80" font-size="9">Out 1 (fast)</text>

            <rect x="44" y="128" width="54" height="22" rx="4" fill="#182430" stroke="#4ade80"/><text x="71" y="143" text-anchor="middle" fill="#f8fafc" font-size="9">Part 2</text>
            <path class="v-dash" d="M 98 139 L 204 139" stroke="#4ade80" stroke-width="2" stroke-dasharray="5 3" fill="none"/>
            <rect x="204" y="128" width="76" height="22" rx="4" fill="#182430" stroke="#4ade80"/><text x="242" y="143" text-anchor="middle" fill="#4ade80" font-size="9">Out 2 (fast)</text>

            <rect x="44" y="160" width="54" height="22" rx="4" fill="#182430" stroke="#4ade80"/><text x="71" y="175" text-anchor="middle" fill="#f8fafc" font-size="9">Part 3</text>
            <path class="v-dash" d="M 98 171 L 204 171" stroke="#4ade80" stroke-width="2" stroke-dasharray="5 3" fill="none"/>
            <rect x="204" y="160" width="76" height="22" rx="4" fill="#182430" stroke="#4ade80"/><text x="242" y="175" text-anchor="middle" fill="#4ade80" font-size="9">Out 3 (fast)</text>

            <rect x="320" y="48" width="296" height="148" rx="10" fill="#2b1218" fill-opacity="0.5" stroke="#fb7185" stroke-width="1.5"/>
            <text x="468" y="68" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">Wide Ops (groupBy, join)</text>
            <text x="468" y="83" text-anchor="middle" fill="#94a3b8" font-size="9">All-to-all network shuffle + disk spill</text>

            <rect x="336" y="96" width="54" height="22" rx="4" fill="#182430" stroke="#fb7185"/><text x="363" y="111" text-anchor="middle" fill="#f8fafc" font-size="9">Part 1</text>
            <rect x="336" y="128" width="54" height="22" rx="4" fill="#182430" stroke="#fb7185"/><text x="363" y="143" text-anchor="middle" fill="#f8fafc" font-size="9">Part 2</text>
            <rect x="336" y="160" width="54" height="22" rx="4" fill="#182430" stroke="#fb7185"/><text x="363" y="175" text-anchor="middle" fill="#f8fafc" font-size="9">Part 3</text>

            <path class="v-dash" d="M 390 107 L 516 139" stroke="#fb7185" stroke-width="1.6" stroke-dasharray="4 3" fill="none"/>
            <path class="v-dash" d="M 390 107 L 516 171" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4 3" fill="none"/>
            <path class="v-dash" d="M 390 139 L 516 107" stroke="#fb7185" stroke-width="1.6" stroke-dasharray="4 3" fill="none"/>
            <path class="v-dash" d="M 390 171 L 516 107" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4 3" fill="none"/>
            <path class="v-dash" d="M 390 139 L 516 171" stroke="#fb7185" stroke-width="1.6" stroke-dasharray="4 3" fill="none"/>

            <rect x="516" y="96" width="84" height="22" rx="4" fill="#182430" stroke="#fbbf24"/><text x="558" y="111" text-anchor="middle" fill="#fbbf24" font-size="9">Key A (skew!)</text>
            <rect x="516" y="128" width="84" height="22" rx="4" fill="#182430" stroke="#fb7185"/><text x="558" y="143" text-anchor="middle" fill="#f8fafc" font-size="9">Key B</text>
            <rect x="516" y="160" width="84" height="22" rx="4" fill="#182430" stroke="#fb7185"/><text x="558" y="175" text-anchor="middle" fill="#f8fafc" font-size="9">Key C</text>
          </svg>`
        }
      },
      {
        title: "Worked Trace: Batch Spark ETL Decoupled from FastAPI/Django/Node.js",
        caption: "Spark crunches 5 TB+ daily in batch and writes indexed serving tables; FastAPI, Django, and Node.js serve millisecond reads to downstream apps.",
        narration: "A classic system-design mistake is letting user-facing web APIs trigger live Spark jobs. Spark has a multi-second job-startup overhead and is built for high-throughput batch processing, not 20-millisecond HTTP responses. At Sedin, we cleanly decoupled the two planes. Databricks PySpark and SQL pipelines ingest, clean, join, and summarize the 5 TB+ daily firehose — including running our TF-IDF + PageRank extractive summarizer — and materialize compact, indexed serving tables. Downstream microservices in FastAPI, Django, and Node.js read directly from those precomputed tables and caches, delivering crisp sub-50-millisecond responses to dashboards and client apps.",
        visual: {
          type: "flow",
          packet: "5 TB+ / day",
          nodes: [
            { icon: "🔥", label: "Databricks Spark", sub: "PySpark + SQL ETL", color: "#fb7185" },
            { icon: "📝", label: "TF-IDF + PageRank", sub: "Extractive summaries", color: "#fbbf24" },
            { icon: "🗄️", label: "Serving Tables", sub: "Partitioned & indexed", color: "#38bdf8" },
            { icon: "🚀", label: "FastAPI/Django/Node", sub: "Low-latency APIs", color: "#4ade80" }
          ]
        }
      },
      {
        title: "The Math Made Intuitive: TF-IDF + PageRank Summarization & ROUGE",
        caption: "Represent sentences as TF-IDF vectors, link similar sentences into a graph, run PageRank to find the most central sentences, and score with ROUGE.",
        narration: "Before reaching for an expensive LLM to summarize millions of documents, classical extractive NLP is remarkably fast, deterministic, and hallucination-free because it selects verbatim sentences. Here is how TF-IDF plus PageRank — known as TextRank — works from first principles. First, convert every sentence into a TF-IDF vector so rare informative terms outweigh filler words like 'the.' Second, build a graph where each sentence is a node and edge weights are cosine similarities between sentences. Third, run PageRank: a sentence gets a high score if it connects strongly to other high-scoring central sentences, with damping factor d = 0.85 preventing dead ends. Finally, evaluate the extracted top-K sentences against human reference summaries using ROUGE-1 recall: the fraction of reference unigrams recovered.",
        formula: "PR(i) = \\frac{1 - d}{N} + d \\sum_{j \\in \\mathcal{N}(i)} \\frac{w_{ij}}{\\sum_{k} w_{jk}} \\, PR(j), \\qquad \\text{ROUGE-1}_R = \\frac{\\sum_{u \\in S_{\\text{ref}}} \\text{count}_{\\text{match}}(u)}{\\sum_{u \\in S_{\\text{ref}}} \\text{count}(u)}",
        formulaNote: "PR(i) = importance of sentence i; d = damping factor (0.85); w_ij = TF-IDF cosine similarity between sentences i and j; N = number of sentences. ROUGE-1 Recall measures unigram overlap with human reference summaries (e.g., 18 matched / 24 reference words = 0.75).",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 205" role="img" aria-label="TextRank sentence similarity graph with central high-PageRank sentence highlighted">
            <rect x="10" y="10" width="620" height="185" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="28" y="34" fill="#94a3b8" font-size="11" font-weight="700">TEXTRANK: SENTENCE SIMILARITY GRAPH (TF-IDF COSINE WEIGHTS)</text>

            <line x1="170" y1="112" x2="86" y2="74" stroke="#38bdf8" stroke-width="2.2"/>
            <line x1="170" y1="112" x2="86" y2="152" stroke="#38bdf8" stroke-width="2.5"/>
            <line x1="170" y1="112" x2="262" y2="74" stroke="#4ade80" stroke-width="3"/>
            <line x1="170" y1="112" x2="262" y2="152" stroke="#38bdf8" stroke-width="1.8"/>
            <line x1="262" y1="74" x2="262" y2="152" stroke="#475569" stroke-width="1.2"/>

            <circle cx="86" cy="74" r="18" fill="#182430" stroke="#38bdf8"/><text x="86" y="78" text-anchor="middle" fill="#cbd5e1" font-size="10">S1</text>
            <circle cx="86" cy="152" r="18" fill="#182430" stroke="#38bdf8"/><text x="86" y="156" text-anchor="middle" fill="#cbd5e1" font-size="10">S2</text>
            <circle class="v-pulse" cx="170" cy="112" r="24" fill="#0f291e" stroke="#4ade80" stroke-width="2.2"/><text x="170" y="110" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">S3</text><text x="170" y="123" text-anchor="middle" fill="#f8fafc" font-size="8.5">0.34</text>
            <circle cx="262" cy="74" r="20" fill="#182430" stroke="#fbbf24" stroke-width="1.6"/><text x="262" y="78" text-anchor="middle" fill="#fbbf24" font-size="10">S4</text>
            <circle cx="262" cy="152" r="16" fill="#182430" stroke="#64748b"/><text x="262" y="156" text-anchor="middle" fill="#94a3b8" font-size="10">S5</text>

            <rect x="330" y="50" width="280" height="128" rx="10" fill="#182430" stroke="#334155"/>
            <text x="346" y="72" fill="#f8fafc" font-size="11" font-weight="700">Why TF-IDF + PageRank Works Here</text>
            <text x="346" y="94" fill="#4ade80" font-size="10">• Zero hallucinations (verbatim sentences)</text>
            <text x="346" y="114" fill="#38bdf8" font-size="10">• Runs in milliseconds per doc on CPU</text>
            <text x="346" y="134" fill="#fbbf24" font-size="10">• Scored with ROUGE-1 / ROUGE-L F1</text>
            <text x="346" y="154" fill="#94a3b8" font-size="9.5">Note: Update ranks synchronously (not in-place)</text>
            <text x="346" y="168" fill="#94a3b8" font-size="9.5">and redistribute dangling-node mass!</text>
          </svg>`
        }
      },
      {
        title: "Tradeoff & Knob: Partition Skew Fixes (Broadcast Join vs Salting)",
        caption: "When one hot key holds 80% of daily records, choosing the right Spark skew strategy cuts job time from 45 minutes to 4 minutes.",
        narration: "Suppose your 5 TB daily pipeline joins a giant clickstream table with a customer table, and one enterprise account — or `NULL` key — accounts for 80% of all rows. A default Sort-Merge Join sends all 4 terabytes of that hot key to a single executor, triggering disk spills and OOM crashes. You have two clean knobs. If the right-hand table is small (under ~100 MB), use a Broadcast Hash Join: copy the small table to every executor and perform a pure narrow map-side join with zero shuffle. If both tables are huge, enable Spark Adaptive Query Execution (AQE) skew join handling or salt the hot key with a random prefix `0..9` to spread it across 10 executors.",
        visual: {
          type: "bars",
          title: "5 TB Join Wall-Clock Time by Spark Optimization Strategy",
          unit: "min",
          max: 50,
          items: [
            { label: "Default Sort-Merge (Skewed)", value: 46, color: "#fb7185", note: "1 straggler spills to disk" },
            { label: "AQE Skew Join Splitting", value: 14, color: "#fbbf24", note: "Auto-splits hot partition" },
            { label: "Key Salting (10x Buckets)", value: 9, color: "#38bdf8", note: "Balances big-to-big join" },
            { label: "Broadcast Hash Join", value: 4, color: "#4ade80", note: "Zero fact-table shuffle!" }
          ]
        }
      },
      {
        title: "Interview Defense & Failure Mode: Skewed OOMs & ROUGE Gaming",
        caption: "Connect data engineering rigor with classical NLP honesty: know when Spark fails at 3 AM and what ROUGE-1 recall can hide.",
        narration: "In interviews, Sedin showcases your production data-engineering backbone — something many pure-prompting AI candidates completely lack. Defend both halves crisply: explain how you diagnose Spark UI stage skew (checking median vs max task duration and shuffle spill bytes) and why classical TF-IDF plus PageRank was the right cost-and-latency choice before LLMs. Then name two sharp failure modes to test: first, an un-broadcasted join hitting a sudden NULL-key spike that triggers an executor OOM crash; second, ROUGE-1 recall gaming, where an extractive summarizer scores high simply by picking overly long sentences — which is why you always report ROUGE F1 (balancing precision and recall) alongside summary length constraints.",
        visual: {
          type: "spotlight",
          icon: "⚡",
          headline: "Interview Defense: Distributed Scale + Classical NLP Floor",
          metrics: [
            { value: "5 TB+", label: "Daily Databricks / Spark volume", color: "#fb7185" },
            { value: "3 Stacks", label: "FastAPI · Django · Node.js APIs", color: "#38bdf8" },
            { value: "ROUGE F1", label: "Precision + Recall on TextRank", color: "#4ade80" }
          ],
          chips: [
            "Failure to test: NULL/hot-key spike causing executor OOM",
            "Failure to test: ROUGE recall gaming via overly long sentences",
            "Check: Spark UI median vs max task time & shuffle spill"
          ]
        }
      }
    ]
  },

  /* =========================================================================
   * INTERVIEW 42 — Cactus: Encrypted File Sharing, Cognito Auth & Audit Logs
   * ========================================================================= */
  {
    id: "42",
    orbitLesson: null,
    orbitInterview: "5",
    category: "interview",
    part: "Interview · Resume",
    badge: "Interview 42",
    accent: "#38bdf8",
    duration: "~4 min",
    title: "Cactus: Encrypted File Sharing, Cognito Auth & Audit Logs",
    summary: "First-principles envelope encryption for a React file-sharing app (~200 users, files up to 10 MB): AWS Cognito authentication, encrypted S3 storage, recipient-only decryption keys, DynamoDB audit logs, and least-privilege boundaries.",
    scenes: [
      {
        title: "The Problem: Plain S3 Leaks, and Direct RSA Chokes on 10 MB Files",
        caption: "Storing plaintext files in S3 exposes everything if a bucket policy slips — yet encrypting a 10 MB PDF directly with asymmetric RSA is impossibly slow.",
        narration: "Imagine building Cactus, a secure React file-sharing web app for roughly 200 users exchanging sensitive documents up to 10 megabytes each. You immediately hit a classic cryptography dilemma. If you store plaintext files in S3 and rely only on bucket permissions, a single misconfigured IAM policy or leaked link exposes every document. On the other hand, if you try to encrypt a 10-megabyte file directly with the recipient's asymmetric public key — like RSA — it fails completely: asymmetric math only handles tiny payloads of a few hundred bytes and is thousands of times slower than symmetric ciphers. We need both the blazing speed of symmetric encryption and the recipient-only access control of key wrapping.",
        visual: {
          type: "compare",
          left: {
            title: "Naive File Sharing",
            badge: "Exposed or Slow",
            color: "#fb7185",
            points: [
              "Plaintext S3 bucket: one IAM slip exposes every file",
              "Shared static password: one leak compromises all 200 users",
              "Direct asymmetric RSA on 10 MB files: size-limited & slow",
              "No immutable audit log of who uploaded or downloaded what"
            ]
          },
          right: {
            title: "Cactus Envelope Encryption Stack",
            badge: "Recipient-Only & Audited",
            color: "#38bdf8",
            points: [
              "Fresh per-file AES-256-GCM DEK encrypts 10 MB in milliseconds",
              "DEK wrapped so only intended recipient can unwrap it",
              "AWS Cognito JWT auth + short-lived scoped S3 presigned URLs",
              "DynamoDB audit ledger logs actor, file hash, timestamp & TTL"
            ]
          }
        }
      },
      {
        title: "The Breakthrough: Envelope Encryption (Fast DEK + Wrapped Key)",
        caption: "Lock the 10 MB file in a fast symmetric safe (DEK), then put only the tiny 32-byte key inside a locked envelope addressed to the recipient.",
        narration: "Envelope encryption solves the speed-versus-access paradox with one elegant trick. When Alice uploads a 10-megabyte file for Bob, we generate a brand-new, random 256-bit symmetric Data Encryption Key — the DEK — and a unique 96-bit nonce. AES-256-GCM encrypts the entire 10-megabyte file in milliseconds and appends a 16-byte authentication tag that detects even a single flipped bit of tampering. Next, instead of re-encrypting the 10 megabytes for Bob, we encrypt ONLY the tiny 32-byte DEK using Bob's recipient key (or scoped KMS/key-wrapping envelope). S3 stores only opaque ciphertext, the wrapped DEK travels safely alongside metadata, and even someone with raw S3 read access sees meaningless noise.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 220" role="img" aria-label="Envelope encryption diagram showing per-file AES-256-GCM DEK and recipient-only key wrapping">
            <rect x="10" y="10" width="620" height="200" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="28" y="34" fill="#94a3b8" font-size="11" font-weight="700">ENVELOPE ENCRYPTION: FAST SYMMETRIC DATA + RECIPIENT-ONLY KEY WRAP</text>

            <rect x="24" y="54" width="124" height="52" rx="8" fill="#182430" stroke="#38bdf8" stroke-width="1.6"/>
            <text x="86" y="76" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">Plaintext File</text>
            <text x="86" y="93" text-anchor="middle" fill="#94a3b8" font-size="9.5">Up to 10 MB</text>

            <path class="v-dash" d="M 148 80 L 194 80" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 3" fill="none"/>

            <rect x="194" y="48" width="154" height="64" rx="8" fill="#182430" stroke="#4ade80" stroke-width="1.6"/>
            <text x="271" y="70" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">AES-256-GCM</text>
            <text x="271" y="87" text-anchor="middle" fill="#f8fafc" font-size="9.5">Fresh 32B DEK + 12B Nonce</text>
            <text x="271" y="102" text-anchor="middle" fill="#94a3b8" font-size="9">+ 16B integrity tag</text>

            <path class="v-dash" d="M 348 80 L 398 80" stroke="#4ade80" stroke-width="2" stroke-dasharray="5 3" fill="none"/>

            <rect class="v-pulse" x="398" y="54" width="214" height="52" rx="8" fill="#0f291e" stroke="#4ade80" stroke-width="1.6"/>
            <text x="505" y="76" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">Encrypted S3 Object</text>
            <text x="505" y="93" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Opaque ciphertext (zero plaintext)</text>

            <path class="v-dash" d="M 271 112 L 271 144" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3" fill="none"/>

            <rect x="164" y="144" width="214" height="48" rx="8" fill="#182430" stroke="#fbbf24" stroke-width="1.6"/>
            <text x="271" y="164" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">Wrap 32B DEK with Recipient Key</text>
            <text x="271" y="180" text-anchor="middle" fill="#94a3b8" font-size="9">Only intended recipient can unwrap DEK</text>

            <path class="v-dash" d="M 378 168 L 418 168" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 3" fill="none"/>

            <rect x="418" y="144" width="194" height="48" rx="8" fill="#182430" stroke="#a78bfa" stroke-width="1.6"/>
            <text x="515" y="164" text-anchor="middle" fill="#a78bfa" font-size="10.5" font-weight="700">DynamoDB Metadata</text>
            <text x="515" y="180" text-anchor="middle" fill="#94a3b8" font-size="9">Wrapped DEK + SHA-256 + Audit</text>
          </svg>`
        }
      },
      {
        title: "Worked Trace: Cognito Auth, Presigned S3 & DynamoDB Audit Trail",
        caption: "Trace a full upload and recipient-only download across React, AWS Cognito, S3, and DynamoDB with least-privilege IAM boundaries.",
        narration: "Let's trace Alice sharing a 6-megabyte contract with Bob in the React app. First, Alice authenticates via AWS Cognito and receives a signed JWT access token; the backend never accepts raw user IDs from the browser without verifying the Cognito signature. Second, the React client encrypts the 6-megabyte file with a fresh AES-256-GCM DEK and wraps that DEK for Bob. Third, the API verifies Alice's Cognito identity, mints a short-lived S3 presigned PUT URL scoped to one exact object key and max 10 MB size, and writes an audit record into DynamoDB containing uploader ID, recipient ID, ciphertext SHA-256, and timestamp. When Bob logs in via Cognito, the API confirms Bob equals `recipient_id`, logs the download event in DynamoDB, and issues a short-lived GET URL so Bob unwraps the DEK and decrypts locally.",
        visual: {
          type: "timeline",
          steps: [
            { time: "Auth", label: "AWS Cognito JWT Verification", status: "ok", detail: "Verifies user identity & group claims; zero static AWS keys in React." },
            { time: "Encrypt", label: "Per-File DEK + Recipient Key Wrap", status: "ok", detail: "6 MB encrypted with AES-256-GCM; 32B DEK wrapped strictly for Bob." },
            { time: "Store", label: "Scoped Presigned S3 Upload", status: "active", detail: "Single-object PUT URL (≤10 MB, 60s TTL); S3 sees ciphertext only." },
            { time: "Audit", label: "DynamoDB Immutable Audit Record", status: "gate", detail: "Logs uploader, recipient, timestamp, SHA-256 & download events." }
          ]
        }
      },
      {
        title: "The Math Made Intuitive: AEAD Overhead & Brute-Force Security",
        caption: "AES-256-GCM adds just 28 bytes of overhead to a 10 MB file while providing 2²⁵⁶ key entropy and cryptographic tamper detection.",
        narration: "Engineers sometimes worry that strong encryption bloats storage or slows down a 200-user web app. Do the exact math on a 10-megabyte file! AES-256-GCM is an Authenticated Encryption with Associated Data cipher, or AEAD. It outputs ciphertext of the exact same byte length as the plaintext, plus a 12-byte random nonce and a 16-byte authentication tag — literally 28 bytes of overhead on 10,485,760 bytes, or 0.00027%! Meanwhile, a fresh 256-bit DEK has 2^256 possible keys, and the 128-bit GCM authentication tag means any attacker trying to tamper with ciphertext in S3 faces a 1-in-2^128 chance of forging a valid tag. And because each file uses a unique DEK, compromising one file never compromises any other file.",
        formula: "\\text{Size}_{\\text{cipher}} = |M| + 12\\text{ B (nonce)} + 16\\text{ B (GCM tag)}, \\qquad P_{\\text{forge}} \\le 2^{-128}",
        formulaNote: "|M| = plaintext file size (up to 10 MB = 10,485,760 B); 12 B nonce ensures unique keystream; 16 B GCM tag guarantees integrity (forgery probability ≤ 2⁻¹²⁸). Total overhead on 10 MB is just 28 bytes (0.00027%).",
        visual: {
          type: "memory",
          title: "10 MB Encrypted Object + Metadata Footprint (Zero Bloat)",
          usedLabel: "10.000028 MB total",
          totalLabel: "10 MB max upload cap",
          blocks: [
            { label: "AES-256-GCM Ciphertext", size: "10.00 MB", color: "#38bdf8", tag: "S3 Object" },
            { label: "Nonce + Auth Tag", size: "28 B", color: "#4ade80", tag: "Integrity" },
            { label: "Wrapped DEK", size: "256 B", color: "#fbbf24", tag: "Recipient-Only" },
            { label: "DynamoDB Audit Row", size: "~400 B", color: "#a78bfa", tag: "Who/When/Hash" }
          ]
        }
      },
      {
        title: "Tradeoff & Knob: Presigned URL TTL & Least-Privilege Scope",
        caption: "Short-lived, single-object presigned URLs shrink the blast radius if a URL leaks — while still giving slow connections time to finish a 10 MB transfer.",
        narration: "Look at the operational security knob in Cactus: the lifetime and scope of S3 presigned URLs paired with IAM least privilege. If you set a presigned URL TTL to 24 hours, anyone who intercepts a browser history entry or proxy log can download the ciphertext all day. If you set it to 5 seconds, users on spotty coffee-shop Wi-Fi fail halfway through a 10-megabyte upload. Setting a tight 60-to-120-second TTL, locking the presigned policy to `content-length-range <= 10 MB` and one exact object key, and ensuring the backend Lambda/API IAM role can only `PutObject`/`GetObject` on the dedicated bucket prefix enforces defense-in-depth at every layer.",
        visual: {
          type: "svg",
          markup: `<svg class="v-svg" viewBox="0 0 640 205" role="img" aria-label="Least-privilege concentric security boundaries in Cactus">
            <rect x="10" y="10" width="620" height="185" rx="14" fill="#0a0f15" stroke="#1e293b" stroke-width="1.5"/>
            <text x="28" y="34" fill="#94a3b8" font-size="11" font-weight="700">DEFENSE IN DEPTH: 4 LEAST-PRIVILEGE SECURITY BOUNDARIES</text>

            <rect x="26" y="48" width="588" height="132" rx="12" fill="#182430" fill-opacity="0.45" stroke="#38bdf8" stroke-width="1.4"/>
            <text x="40" y="67" fill="#38bdf8" font-size="10" font-weight="700">Ring 1: AWS Cognito Identity (Verified JWT, ~200 scoped users)</text>

            <rect x="46" y="76" width="548" height="94" rx="10" fill="#182430" fill-opacity="0.65" stroke="#fbbf24" stroke-width="1.4"/>
            <text x="60" y="95" fill="#fbbf24" font-size="10" font-weight="700">Ring 2: Least-Privilege IAM + Presigned URL (60-120s TTL, ≤10 MB, 1 key)</text>

            <rect x="66" y="104" width="508" height="56" rx="8" fill="#0f291e" fill-opacity="0.7" stroke="#4ade80" stroke-width="1.5"/>
            <text x="80" y="123" fill="#4ade80" font-size="10" font-weight="700">Ring 3: Per-File Envelope Encryption (AES-256-GCM + Recipient-Only Wrapped DEK)</text>
            <text x="80" y="143" fill="#a78bfa" font-size="9.5" font-weight="700">Ring 4: DynamoDB Immutable Audit Log (Every upload, access &amp; failed auth recorded)</text>
          </svg>`
        }
      },
      {
        title: "Interview Defense & Failure Mode: Nonce Reuse & Threat-Model Honesty",
        caption: "Prove real security engineering maturity by naming the exact catastrophic crypto bug to prevent — AES-GCM nonce reuse — and stating your threat model cleanly.",
        narration: "In a security or system-design interview, never claim a system is 'unhackable.' Instead, state your threat model cleanly: Cactus protects file confidentiality and integrity against S3 exposure, unauthorized users, and network eavesdropping, while maintaining an auditable DynamoDB trail for all 200 users. Then immediately call out the #1 cryptographic failure mode you must test against: AES-GCM nonce reuse. If the same DEK and 12-byte nonce are ever reused to encrypt two different files, an attacker can XOR the ciphertexts and break both confidentiality and authenticity! Generating a fresh per-file DEK with a cryptographically secure random nonce guarantees uniqueness — and your automated test suite should also verify that User A's Cognito JWT receives a strict 403 Forbidden when requesting User B's wrapped DEK.",
        visual: {
          type: "spotlight",
          icon: "🔐",
          headline: "Interview Defense: Envelope Crypto + Explicit Threat Model",
          metrics: [
            { value: "200 Users", label: "Cognito JWT + 10 MB file cap", color: "#38bdf8" },
            { value: "AES-256", label: "GCM per-file DEK + recipient wrap", color: "#4ade80" },
            { value: "DynamoDB", label: "Tamper-evident audit metadata", color: "#a78bfa" }
          ],
          chips: [
            "Failure to test: Never reuse AES-GCM (DEK, nonce) pair",
            "Failure to test: Cross-user JWT requesting another's DEK → 403",
            "Failure to test: Expired presigned URL rejected by S3"
          ]
        }
      }
    ]
  }
]);
