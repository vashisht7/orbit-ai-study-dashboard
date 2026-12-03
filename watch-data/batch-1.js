/* Orbit Watch — Batch 1: Chapters 01–06 (Foundations & Neural LM Pipeline) */
window.WATCH_EPISODES = (window.WATCH_EPISODES || []).concat([
  /* =========================================================================
     CHAPTER 01 — A small app, a clear goal, and a new way to learn
     ========================================================================= */
  {
    id: "01",
    orbitLesson: "01",
    part: "Start here",
    badge: "Chapter 01",
    accent: "#38bdf8",
    title: "A small app, a clear goal, and a new way to learn",
    duration: "~3.5 min",
    summary: "Why reliable AI apps split probabilistic language understanding from deterministic validation and execution, using NoteEchoes voice-to-reminder.",
    scenes: [
      {
        title: "Why naive voice-to-reminder apps break",
        caption: "Rigid rules shatter on messy human speech, while unguarded AI models hallucinate dates and fire wrong actions.",
        narration: "Suppose you are building NoteEchoes, a tiny voice app that turns a spoken thought like 'Remind me to pay the electric bill next Friday at five' into a real calendar reminder. If you write rigid string rules, the first person who says 'evening' or 'this coming Friday' breaks your parser. Yet if you hand an AI model direct access to your calendar, a single hallucinated date silently schedules the wrong day. Neither extreme is safe on its own.",
        visual: {
          type: "compare",
          left: {
            title: "Pure Regex / Rules",
            badge: "Too Brittle",
            color: "#fb7185",
            points: [
              "Breaks on phrasing like 'next Friday evening'",
              "Cannot infer intent from casual spoken notes",
              "Explodes into hundreds of fragile edge cases"
            ]
          },
          right: {
            title: "Unguarded AI Execution",
            badge: "Too Risky",
            color: "#fbbf24",
            points: [
              "Model may invent a date or drop the time",
              "Free-form text cannot be trusted by OS APIs",
              "Silent failures corrupt the user's real reminders"
            ]
          }
        }
      },
      {
        title: "The breakthrough: propose vs. validate",
        caption: "Let the AI model propose structured JSON, then let deterministic app code validate and execute the action.",
        narration: "Here is the architectural idea that unlocks every reliable AI product: draw a hard boundary between proposing and executing. The neural model excels at fuzzy human language, so its only job is to read the transcript and propose a structured JSON draft. Across the boundary sits ordinary, deterministic app code. It checks the schema, resolves relative dates against today's clock, and only then writes the reminder. Intelligence proposes; code disposes.",
        visual: {
          type: "svg",
          markup: "<svg viewBox='0 0 640 220' role='img' aria-label='Proposal vs validation boundary diagram'><rect x='16' y='52' width='132' height='108' rx='14' fill='#182430' stroke='#38bdf8' stroke-width='1.5'/><text x='82' y='84' text-anchor='middle' fill='#38bdf8' font-size='12' font-weight='700'>1. Human Voice</text><text x='82' y='108' text-anchor='middle' fill='#f8fafc' font-size='11'>\"Pay electric bill</text><text x='82' y='124' text-anchor='middle' fill='#f8fafc' font-size='11'>next Friday 5pm\"</text><text x='82' y='146' text-anchor='middle' fill='#94a3b8' font-size='10'>Messy &amp; fuzzy</text><line x1='152' y1='106' x2='196' y2='106' stroke='#38bdf8' stroke-width='2' class='v-dash'/><rect x='200' y='44' width='146' height='124' rx='14' fill='#182430' stroke='#a78bfa' stroke-width='1.8' class='v-pulse'/><text x='273' y='72' text-anchor='middle' fill='#a78bfa' font-size='12' font-weight='700'>2. AI Model (Propose)</text><text x='273' y='96' text-anchor='middle' fill='#cbd5e1' font-size='10.5' font-family='ui-monospace,monospace'>{ intent: \"remind\",</text><text x='273' y='113' text-anchor='middle' fill='#cbd5e1' font-size='10.5' font-family='ui-monospace,monospace'>  task: \"pay bill\",</text><text x='273' y='130' text-anchor='middle' fill='#cbd5e1' font-size='10.5' font-family='ui-monospace,monospace'>  when: \"Fri 17:00\" }</text><text x='273' y='154' text-anchor='middle' fill='#94a3b8' font-size='10'>Probabilistic draft</text><line x1='382' y1='20' x2='382' y2='196' stroke='#fbbf24' stroke-width='2.5' class='v-dash'/><rect x='348' y='8' width='68' height='22' rx='8' fill='#fbbf24'/><text x='382' y='23' text-anchor='middle' fill='#0a0f15' font-size='10' font-weight='800'>GATE</text><line x1='350' y1='106' x2='418' y2='106' stroke='#fbbf24' stroke-width='2' class='v-dash'/><rect x='422' y='44' width='200' height='124' rx='14' fill='#182430' stroke='#4ade80' stroke-width='1.8'/><text x='522' y='72' text-anchor='middle' fill='#4ade80' font-size='12' font-weight='700'>3. App Code (Validate &amp; Run)</text><text x='522' y='98' text-anchor='middle' fill='#f8fafc' font-size='11'>✓ Valid JSON schema</text><text x='522' y='118' text-anchor='middle' fill='#f8fafc' font-size='11'>✓ Anchor date to today</text><text x='522' y='138' text-anchor='middle' fill='#f8fafc' font-size='11'>✓ Save to EventKit DB</text><text x='522' y='156' text-anchor='middle' fill='#4ade80' font-size='10' font-weight='700'>100% deterministic</text></svg>"
        }
      },
      {
        title: "Trace one voice note end to end",
        caption: "Each stage transforms the note into a stricter representation until it is safe to save.",
        narration: "Watch one real NoteEchoes utterance travel through the pipeline. First, on-device speech recognition transcribes audio into text. Next, the language model extracts the intent, task, relative time phrase, and a confidence score into JSON. Then our validator checks every required field and resolves 'Friday 5pm' against the phone's actual timezone and clock. Only when every check passes does the app schedule the OS notification.",
        visual: {
          type: "flow",
          nodes: [
            { icon: "🎙️", label: "Speech", sub: "Whisper / ASR", color: "#38bdf8" },
            { icon: "🧠", label: "LLM Draft", sub: "JSON proposal", color: "#a78bfa" },
            { icon: "🛡️", label: "Validator", sub: "Schema + clock", color: "#fbbf24" },
            { icon: "📅", label: "Reminder", sub: "Safe OS write", color: "#4ade80" }
          ],
          packet: "{ task: 'Pay electric bill', due: '2026-05-08T17:00-04:00', conf: 0.94 } → SAVED"
        }
      },
      {
        title: "The safety contract as a clean equation",
        caption: "Wrapping a probabilistic model inside a deterministic validator guarantees bounded behavior.",
        narration: "We can write this entire engineering pattern as one clean composition of functions. Think of the neural model as a function f with learned weights theta that maps raw input x to a candidate proposal. Then our deterministic validator V wraps around it. If the proposal is valid — say a real ISO timestamp — V executes it. If the model outputs something ambiguous like 'someday', V intercepts it and returns a safe clarification prompt.",
        formula: "y_{\\text{safe}} = V\\big(f_{\\theta}(x),\\; t_{\\text{now}}\\big)",
        formulaNote: "x = voice transcript; f_θ(x) = model's JSON proposal; t_now = device clock; V(·) = deterministic validator returning either a verified reminder or a safe ask-user fallback.",
        visual: {
          type: "svg",
          markup: "<svg viewBox='0 0 640 215' role='img' aria-label='Validator routing valid vs invalid proposals'><rect x='24' y='72' width='136' height='68' rx='12' fill='#182430' stroke='#a78bfa' stroke-width='1.5'/><text x='92' y='100' text-anchor='middle' fill='#a78bfa' font-size='12' font-weight='700'>Model f_θ(x)</text><text x='92' y='120' text-anchor='middle' fill='#cbd5e1' font-size='10.5'>Proposed JSON</text><path d='M 164 106 L 232 106' stroke='#38bdf8' stroke-width='2' class='v-dash'/><polygon points='236,106 300,66 364,106 300,146' fill='#182430' stroke='#fbbf24' stroke-width='2'/><text x='300' y='103' text-anchor='middle' fill='#fbbf24' font-size='12' font-weight='700'>Validator V</text><text x='300' y='119' text-anchor='middle' fill='#94a3b8' font-size='9.5'>schema + time</text><path d='M 364 96 Q 405 56 446 56' fill='none' stroke='#4ade80' stroke-width='2.2' class='v-dash'/><rect x='450' y='26' width='168' height='62' rx='12' fill='#0a0f15' stroke='#4ade80' stroke-width='1.5'/><text x='534' y='50' text-anchor='middle' fill='#4ade80' font-size='11.5' font-weight='700'>✓ Pass: Execute</text><text x='534' y='70' text-anchor='middle' fill='#cbd5e1' font-size='10' font-family='ui-monospace,monospace'>2026-05-08T17:00</text><path d='M 364 116 Q 405 156 446 156' fill='none' stroke='#fb7185' stroke-width='2.2' class='v-dash'/><rect x='450' y='126' width='168' height='62' rx='12' fill='#0a0f15' stroke='#fb7185' stroke-width='1.5'/><text x='534' y='150' text-anchor='middle' fill='#fb7185' font-size='11.5' font-weight='700'>✕ Reject: Clarify</text><text x='534' y='170' text-anchor='middle' fill='#cbd5e1' font-size='10' font-family='ui-monospace,monospace'>\"someday\" → Ask user</text></svg>"
        }
      },
      {
        title: "What happens when the user mumbles?",
        caption: "Low confidence or missing fields trip the validation gate cleanly instead of creating bad data.",
        narration: "Now let us stress-test the boundary. Suppose the user mumbles, 'Remind me about that thing Tuesday maybe?' The model still produces a structured draft, but the task is vague and confidence drops to zero point four two. Because our deterministic gate enforces a minimum threshold of zero point seven five and requires a concrete time, it halts automatic creation and pops up a one-tap confirmation card. Gracefully asking beats silently guessing.",
        visual: {
          type: "timeline",
          steps: [
            { time: "0.0s", label: "Transcript received", status: "ok", detail: "\"Remind me about that thing Tuesday maybe?\"" },
            { time: "0.2s", label: "Model proposes draft", status: "active", detail: "task: 'that thing', due: 'Tuesday?', conf: 0.42" },
            { time: "0.2s", label: "Validator gate trips", status: "gate", detail: "conf 0.42 < 0.75 & missing clock time" },
            { time: "0.3s", label: "Safe UI fallback", status: "ok", detail: "Shows 1-tap clarification card instead of bad write" }
          ]
        }
      },
      {
        title: "From NoteEchoes to enterprise AI systems",
        caption: "Every production AI app — local MLX on iPhone or enterprise tool-calling agents — relies on this same boundary.",
        narration: "This tiny NoteEchoes design scales all the way to enterprise production. Whether you run a small quantized model locally with Apple MLX for private voice notes or orchestrate enterprise tool-calling agents over a billing API, the rule never changes: treat model outputs as untrusted proposals. One failure mode you must always test is unanchored relative time — if you forget to pass today's date and timezone into the prompt and validator, 'next Friday' will quietly drift.",
        visual: {
          type: "spotlight",
          icon: "🛡️",
          headline: "Propose with AI · Verify with Code",
          metrics: [
            { value: "JSON", label: "Strict model output contract", color: "#38bdf8" },
            { value: "0", label: "Unvalidated OS writes", color: "#4ade80" },
            { value: "Test!", label: "Relative dates & timezone drift", color: "#fb7185" }
          ],
          chips: ["NoteEchoes + MLX", "Schema Validation", "Safe Fallbacks", "Enterprise Tool Calling"]
        }
      }
    ]
  },

  /* =========================================================================
     CHAPTER 02 — Numbers, vectors and matrices without the mystery
     ========================================================================= */
  {
    id: "02",
    orbitLesson: "02",
    part: "Make the numbers familiar",
    badge: "Chapter 02",
    accent: "#4ade80",
    title: "Numbers, vectors and matrices without the mystery",
    duration: "~4 min",
    summary: "Why AI represents meanings as coordinate arrows (vectors), how dot products measure geometric alignment, and how matrices transform spaces in one shot.",
    scenes: [
      {
        title: "Why raw text cannot measure similarity",
        caption: "To a CPU, 'king' and 'queen' are just unrelated character codes — no closer than 'king' and 'banana'.",
        narration: "Before we touch a single neural network, we face a basic problem: computers only understand numbers, not meanings. If you store the word 'king' as ASCII bytes and 'queen' as ASCII bytes, there is zero mathematical hint that they belong to the same royal concept. To a raw string comparison, 'king' is just as unrelated to 'queen' as it is to 'banana'. To let a machine reason about similarity, we need a numeric coordinate system.",
        visual: {
          type: "compare",
          left: {
            title: "Raw Text / ASCII Codes",
            badge: "No Geometry",
            color: "#fb7185",
            points: [
              "'king'  → [107, 105, 110, 103]",
              "'queen' → [113, 117, 101, 101, 110]",
              "Zero shared pattern — meaning is invisible"
            ]
          },
          right: {
            title: "Meaning as Coordinates",
            badge: "Vector Space",
            color: "#4ade80",
            points: [
              "'king'   → [0.90, 0.80] (royalty, human)",
              "'queen'  → [0.85, 0.86] (points nearly same way!)",
              "'banana' → [-0.70, 0.20] (points far away)"
            ]
          }
        }
      },
      {
        title: "The breakthrough: meaning as arrows in space",
        caption: "A vector is just an arrow from the origin — similar concepts point in similar directions.",
        narration: "Imagine placing every concept on a map where each axis measures one hidden trait — say 'royalty' horizontally and 'personhood' vertically. Now each word becomes a vector: a list of coordinates you can picture as an arrow starting at the origin. Look at the arrows for 'king' and 'queen': they point almost in the exact same direction. Meanwhile, 'banana' points off into a completely different quadrant. Real language models do this in thousands of dimensions, not just two.",
        visual: {
          type: "svg",
          markup: "<svg viewBox='0 0 640 225' role='img' aria-label='2D vector space showing king, queen, and banana arrows'><defs><marker id='arrG' markerWidth='8' markerHeight='8' refX='6' refY='4' orient='auto'><path d='M0,0 L8,4 L0,8 Z' fill='#4ade80'/></marker><marker id='arrB' markerWidth='8' markerHeight='8' refX='6' refY='4' orient='auto'><path d='M0,0 L8,4 L0,8 Z' fill='#38bdf8'/></marker><marker id='arrR' markerWidth='8' markerHeight='8' refX='6' refY='4' orient='auto'><path d='M0,0 L8,4 L0,8 Z' fill='#fb7185'/></marker></defs><line x1='320' y1='18' x2='320' y2='205' stroke='#334155' stroke-width='1.5'/><line x1='80' y1='175' x2='560' y2='175' stroke='#334155' stroke-width='1.5'/><text x='552' y='193' text-anchor='end' fill='#94a3b8' font-size='11'>Royalty axis →</text><text x='330' y='30' fill='#94a3b8' font-size='11'>↑ Human axis</text><line x1='320' y1='175' x2='490' y2='60' stroke='#4ade80' stroke-width='3' marker-end='url(#arrG)'/><text x='498' y='56' fill='#4ade80' font-size='12' font-weight='700'>king [0.90, 0.80]</text><line x1='320' y1='175' x2='472' y2='45' stroke='#38bdf8' stroke-width='3' marker-end='url(#arrB)'/><text x='480' y='36' fill='#38bdf8' font-size='12' font-weight='700'>queen [0.85, 0.86]</text><path d='M 378 136 A 70 70 0 0 0 368 128' fill='none' stroke='#fbbf24' stroke-width='2.5' class='v-pulse'/><text x='415' y='138' fill='#fbbf24' font-size='11' font-weight='700'>tiny angle!</text><line x1='320' y1='175' x2='175' y2='135' stroke='#fb7185' stroke-width='3' marker-end='url(#arrR)'/><text x='166' y='126' text-anchor='end' fill='#fb7185' font-size='12' font-weight='700'>banana [-0.70, 0.20]</text><circle cx='320' cy='175' r='4.5' fill='#f8fafc'/></svg>"
        }
      },
      {
        title: "The dot product: measuring geometric alignment",
        caption: "Multiply matching coordinates and add them up — geometrically, that measures how much one arrow projects onto another.",
        narration: "How do we score whether two arrows point the same way? With the dot product. Take vector a equals three, two and vector b equals four, one. Multiply the first entries, three times four is twelve; multiply the second entries, two times one is two; add them to get fourteen. Geometrically, dropping a shadow from arrow a straight onto arrow b shows strong overlap. If two arrows meet at a right angle, like minus two, three against three, two, the shadow vanishes and the dot product is exactly zero.",
        visual: {
          type: "svg",
          markup: "<svg viewBox='0 0 640 225' role='img' aria-label='2D dot product geometric projection diagram'><defs><marker id='dpA' markerWidth='8' markerHeight='8' refX='6' refY='4' orient='auto'><path d='M0,0 L8,4 L0,8 Z' fill='#38bdf8'/></marker><marker id='dpB' markerWidth='8' markerHeight='8' refX='6' refY='4' orient='auto'><path d='M0,0 L8,4 L0,8 Z' fill='#4ade80'/></marker><marker id='dpC' markerWidth='8' markerHeight='8' refX='6' refY='4' orient='auto'><path d='M0,0 L8,4 L0,8 Z' fill='#fb7185'/></marker></defs><line x1='90' y1='185' x2='590' y2='185' stroke='#334155' stroke-width='1.5'/><line x1='150' y1='20' x2='150' y2='200' stroke='#334155' stroke-width='1.5'/><line x1='150' y1='185' x2='390' y2='125' stroke='#4ade80' stroke-width='3' marker-end='url(#dpB)'/><text x='398' y='125' fill='#4ade80' font-size='12' font-weight='700'>b = [4, 1]</text><line x1='150' y1='185' x2='330' y2='65' stroke='#38bdf8' stroke-width='3' marker-end='url(#dpA)'/><text x='338' y='60' fill='#38bdf8' font-size='12' font-weight='700'>a = [3, 2]</text><line x1='330' y1='65' x2='348' y2='136' stroke='#fbbf24' stroke-width='2' class='v-dash'/><line x1='150' y1='185' x2='348' y2='136' stroke='#fbbf24' stroke-width='4.5' stroke-opacity='0.65'/><text x='262' y='174' fill='#fbbf24' font-size='11' font-weight='700'>projection shadow</text><line x1='150' y1='185' x2='70' y2='65' stroke='#fb7185' stroke-width='2.4' stroke-dasharray='5 4' marker-end='url(#dpC)'/><text x='62' y='54' fill='#fb7185' font-size='11' font-weight='700'>c = [-2, 3] (90° → 0)</text><rect x='436' y='24' width='186' height='74' rx='12' fill='#182430' stroke='#38bdf8' stroke-width='1.4'/><text x='529' y='46' text-anchor='middle' fill='#f8fafc' font-size='11.5' font-weight='700'>a · b = 3(4) + 2(1) = 14</text><text x='529' y='68' text-anchor='middle' fill='#fb7185' font-size='11'>a · c = 3(-2) + 2(3) = 0</text><text x='529' y='88' text-anchor='middle' fill='#94a3b8' font-size='10'>Big = aligned · 0 = unrelated</text></svg>"
        }
      },
      {
        title: "Matrices: many dot products in one shot",
        caption: "A matrix stacks multiple detector vectors as rows so one multiplication transforms an entire vector at once.",
        narration: "Suppose you want to test an input vector against not one feature, but two — or four thousand — simultaneously. Instead of looping one by one, stack those detector vectors as rows of a matrix W. Multiplying W by x simply computes one dot product per row. Look at the numbers: row one dotted with x gives two times one plus zero times two plus one times three, which is five. Row two gives minus one plus two plus zero, which is one. One matrix multiply reshapes the whole vector space in parallel.",
        formula: "(W\\mathbf{x})_i = \\sum_{j=1}^{d} W_{ij} x_j = \\mathbf{w}_i \\cdot \\mathbf{x}",
        formulaNote: "W is a 2×3 weight matrix whose rows w_i are feature detectors; x is the 3×1 input vector; output entry i is the dot product of row i with x. Worked: [2,0,1]·[1,2,3]=5 and [-1,1,0]·[1,2,3]=1.",
        visual: {
          type: "matrix",
          left: { label: "Weight Matrix W", shape: "2×3", rows: [["2", "0", "1"], ["-1", "1", "0"]] },
          op: "×",
          right: { label: "Input x", shape: "3×1", rows: [["1"], ["2"], ["3"]] },
          result: { label: "Output Wx", shape: "2×1", rows: [["5"], ["1"]] }
        }
      },
      {
        title: "Rotate the arrow, watch alignment respond",
        caption: "For unit-length vectors, the dot product equals cos(θ): +1 when parallel, 0 at 90°, and -1 when opposite.",
        narration: "To build rock-solid intuition, freeze both arrows at length one and slowly rotate one away from the other. At zero degrees they point identically, giving plus one point zero. At forty-five degrees, alignment softens to zero point seven one. At ninety degrees they are perpendicular — completely independent — so the score hits zero. Keep rotating to one hundred eighty degrees and they point directly opposite, scoring minus one. That cosine curve powers semantic search and attention.",
        visual: {
          type: "bars",
          title: "Dot product of two unit vectors as the angle θ opens",
          max: 100,
          items: [
            { label: "0° Same dir", value: 100, color: "#4ade80", note: "+1.00" },
            { label: "45° Similar", value: 71, color: "#38bdf8", note: "+0.71" },
            { label: "90° Unrelated", value: 4, color: "#fbbf24", note: "0.00" },
            { label: "180° Opposite", value: 4, color: "#fb7185", note: "-1.00" }
          ]
        }
      },
      {
        title: "Why GPUs & Apple Silicon love matrices",
        caption: "Every LLM layer, attention score, and NoteEchoes semantic search is just batched matrix multiplication.",
        narration: "Here is why this matters in production: modern hardware like NVIDIA Tensor Cores and Apple Silicon AMX units are literally silicon engines built to multiply matrices at trillions of operations per second. When NoteEchoes searches your notes or an enterprise RAG pipeline ranks documents, it is running dot products. One failure mode to always check: if you forget to normalize vector lengths before taking raw dot products, a longer vector can unfairly outscore a better-aligned shorter one.",
        visual: {
          type: "spotlight",
          icon: "⚡",
          headline: "Vectors Encode Meaning · Matrices Move Space",
          metrics: [
            { value: "w·x", label: "Core operation of every neuron", color: "#4ade80" },
            { value: "AMX / GPU", label: "Hardware built for matmul", color: "#38bdf8" },
            { value: "Test!", label: "Normalize lengths for cosine search", color: "#fb7185" }
          ],
          chips: ["Dot Product", "Cosine Similarity", "Linear Projection", "Apple Silicon MLX"]
        }
      }
    ]
  },

  /* =========================================================================
     CHAPTER 03 — Scores become probabilities: softmax and temperature
     ========================================================================= */
  {
    id: "03",
    orbitLesson: "03",
    part: "Make the numbers familiar",
    badge: "Chapter 03",
    accent: "#fbbf24",
    title: "Scores become probabilities: softmax and temperature",
    duration: "~4 min",
    summary: "How raw unbounded logits become valid probabilities via numerically stable softmax, and how temperature T controls sharpness vs. creativity.",
    scenes: [
      {
        title: "Raw logits are not probabilities",
        caption: "A neural network outputs unbounded scores — positive, negative, and never summing to 100%.",
        narration: "When a language model finishes reading 'Remind me to pay the...', its final matrix multiply hands back one raw score — called a logit — for every word in its vocabulary. Maybe 'bill' scores three point two, 'rent' scores one point eight, 'taxes' scores zero point four, and 'mars' scores minus one point five. Those numbers tell us who is ahead, but you cannot sample from them directly: negative probabilities make no sense, and the scores do not sum to one.",
        visual: {
          type: "bars",
          title: "Raw next-token logits after 'Remind me to pay the...'",
          max: 4,
          items: [
            { label: "'bill'", value: 3.2, color: "#4ade80", note: "+3.20" },
            { label: "'rent'", value: 1.8, color: "#38bdf8", note: "+1.80" },
            { label: "'taxes'", value: 0.4, color: "#fbbf24", note: "+0.40" },
            { label: "'mars'", value: 0.2, color: "#fb7185", note: "-1.50 (neg!)" }
          ]
        }
      },
      {
        title: "The breakthrough: exponentiate, then normalize",
        caption: "Raising e to each logit makes every value strictly positive and amplifies winners before dividing by the sum.",
        narration: "How do we turn any list of negative and positive scores into clean probabilities? Softmax uses a two-step trick. First, raise Euler's number e to the power of each logit. Even a negative logit like minus one point five becomes positive — around zero point two two — while a higher logit like three point two shoots up to twenty-four point five. Second, divide every positive value by their total sum. Now every entry lies between zero and one, and together they add up to exactly one hundred percent.",
        visual: {
          type: "svg",
          markup: "<svg viewBox='0 0 640 220' role='img' aria-label='Softmax funnel from logits to exp to probabilities'><rect x='18' y='34' width='156' height='152' rx='13' fill='#182430' stroke='#94a3b8' stroke-width='1.4'/><text x='96' y='58' text-anchor='middle' fill='#cbd5e1' font-size='12' font-weight='700'>1. Raw Logits z</text><text x='96' y='88' text-anchor='middle' fill='#4ade80' font-size='12' font-family='ui-monospace,monospace'>bill:  +3.2</text><text x='96' y='112' text-anchor='middle' fill='#38bdf8' font-size='12' font-family='ui-monospace,monospace'>rent:  +1.8</text><text x='96' y='136' text-anchor='middle' fill='#fbbf24' font-size='12' font-family='ui-monospace,monospace'>taxes: +0.4</text><text x='96' y='160' text-anchor='middle' fill='#fb7185' font-size='12' font-family='ui-monospace,monospace'>mars:  -1.5</text><line x1='178' y1='110' x2='228' y2='110' stroke='#fbbf24' stroke-width='2.2' class='v-dash'/><text x='203' y='98' text-anchor='middle' fill='#fbbf24' font-size='11' font-weight='700'>e^z</text><rect x='232' y='34' width='168' height='152' rx='13' fill='#182430' stroke='#fbbf24' stroke-width='1.6' class='v-pulse'/><text x='316' y='58' text-anchor='middle' fill='#fbbf24' font-size='12' font-weight='700'>2. Positive e^z</text><text x='316' y='88' text-anchor='middle' fill='#4ade80' font-size='12' font-family='ui-monospace,monospace'>24.53</text><text x='316' y='112' text-anchor='middle' fill='#38bdf8' font-size='12' font-family='ui-monospace,monospace'> 6.05</text><text x='316' y='136' text-anchor='middle' fill='#fbbf24' font-size='12' font-family='ui-monospace,monospace'> 1.49</text><text x='316' y='160' text-anchor='middle' fill='#fb7185' font-size='12' font-family='ui-monospace,monospace'> 0.22  (Σ=32.3)</text><line x1='404' y1='110' x2='454' y2='110' stroke='#4ade80' stroke-width='2.2' class='v-dash'/><text x='429' y='98' text-anchor='middle' fill='#4ade80' font-size='11' font-weight='700'>÷ Σ</text><rect x='458' y='34' width='164' height='152' rx='13' fill='#182430' stroke='#4ade80' stroke-width='1.8'/><text x='540' y='58' text-anchor='middle' fill='#4ade80' font-size='12' font-weight='700'>3. Probabilities p</text><text x='540' y='88' text-anchor='middle' fill='#4ade80' font-size='12' font-weight='700' font-family='ui-monospace,monospace'>bill:  76.0%</text><text x='540' y='112' text-anchor='middle' fill='#38bdf8' font-size='12' font-family='ui-monospace,monospace'>rent:  18.7%</text><text x='540' y='136' text-anchor='middle' fill='#fbbf24' font-size='12' font-family='ui-monospace,monospace'>taxes:  4.6%</text><text x='540' y='160' text-anchor='middle' fill='#fb7185' font-size='12' font-family='ui-monospace,monospace'>mars:   0.7%</text></svg>"
        }
      },
      {
        title: "The hidden trap: why we subtract max(z)",
        caption: "Naive exp(1000) overflows float32 to Infinity and NaN — shifting by max(z) gives the exact same probabilities safely.",
        narration: "There is a famous numerical bug waiting inside naive softmax. Suppose three logits happen to be large: one thousand, nine hundred ninety-nine, and nine hundred ninety-eight. Computing e to the one thousand overflows float32 straight to Infinity, and Infinity divided by Infinity crashes your model with NaN. The fix is pure algebra: subtract the maximum logit, one thousand, from every score first. The shifted logits become zero, minus one, and minus two. Every exponential stays safely at or below one, and the final probabilities are mathematically identical.",
        visual: {
          type: "flow",
          nodes: [
            { icon: "💥", label: "Logits", sub: "[1000, 999, 998]", color: "#fb7185" },
            { icon: "➖", label: "Shift −m", sub: "[0, -1, -2]", color: "#fbbf24" },
            { icon: "📈", label: "Safe exp", sub: "[1.00, 0.37, 0.14]", color: "#38bdf8" },
            { icon: "✅", label: "Normalize", sub: "[66.5%, 24.5%, 9.0%]", color: "#4ade80" }
          ],
          packet: "Subtracting m = max(z) cancels out in numerator & denominator — zero overflow, exact result!"
        }
      },
      {
        title: "The formula: stable softmax with temperature T",
        caption: "Dividing logits by T before exponentiating stretches gaps when T < 1 and compresses gaps when T > 1.",
        narration: "Now add one single knob: temperature T. Before we exponentiate, we divide each shifted logit by T. When T is small, say zero point five, every difference between logits doubles, so the leader runs away with almost all the probability mass. When T is large, say two point zero, differences shrink in half, lifting the underdogs. Plug in logits three, two, one: at T equals one, the winner gets sixty-six point five percent; at T equals zero point five, it jumps to eighty-four point four percent.",
        formula: "p_i = \\frac{e^{(z_i - m)/T}}{\\sum_j e^{(z_j - m)/T}}, \\quad m = \\max_k z_k",
        formulaNote: "z_i = raw logit for token i; m = largest logit (prevents overflow); T > 0 = temperature. Example z=[3,2,1]: T=1.0 → [66.5%, 24.5%, 9.0%]; T=0.5 → [84.4%, 11.4%, 1.5%].",
        visual: {
          type: "svg",
          markup: "<svg viewBox='0 0 640 210' role='img' aria-label='Low temperature sharp peak vs high temperature flat distribution'><rect x='24' y='24' width='276' height='162' rx='14' fill='#182430' stroke='#38bdf8' stroke-width='1.5'/><text x='162' y='48' text-anchor='middle' fill='#38bdf8' font-size='12' font-weight='700'>Low T = 0.4 (Sharp / Focused)</text><rect x='64' y='66' width='42' height='92' rx='5' fill='#4ade80'/><rect x='122' y='138' width='42' height='20' rx='5' fill='#38bdf8'/><rect x='180' y='152' width='42' height='6' rx='3' fill='#fbbf24'/><rect x='238' y='155' width='42' height='3' rx='2' fill='#fb7185'/><text x='85' y='174' text-anchor='middle' fill='#cbd5e1' font-size='10'>88%</text><text x='143' y='174' text-anchor='middle' fill='#cbd5e1' font-size='10'>10%</text><text x='201' y='174' text-anchor='middle' fill='#cbd5e1' font-size='10'>2%</text><text x='259' y='174' text-anchor='middle' fill='#cbd5e1' font-size='10'>0%</text><rect x='340' y='24' width='276' height='162' rx='14' fill='#182430' stroke='#fbbf24' stroke-width='1.5'/><text x='478' y='48' text-anchor='middle' fill='#fbbf24' font-size='12' font-weight='700'>High T = 1.8 (Flat / Creative)</text><rect x='380' y='100' width='42' height='58' rx='5' fill='#4ade80'/><rect x='438' y='118' width='42' height='40' rx='5' fill='#38bdf8'/><rect x='496' y='132' width='42' height='26' rx='5' fill='#fbbf24'/><rect x='554' y='142' width='42' height='16' rx='5' fill='#fb7185'/><text x='401' y='174' text-anchor='middle' fill='#cbd5e1' font-size='10'>45%</text><text x='459' y='174' text-anchor='middle' fill='#cbd5e1' font-size='10'>29%</text><text x='517' y='174' text-anchor='middle' fill='#cbd5e1' font-size='10'>17%</text><text x='575' y='174' text-anchor='middle' fill='#cbd5e1' font-size='10'>9%</text></svg>"
        }
      },
      {
        title: "Drag temperature T live!",
        caption: "Slide T left to lock onto the top token, or slide T right to give lower-ranked words a fighting chance.",
        narration: "Try it yourself right now. Grab the temperature slider below and drag it down toward zero point two: watch 'bill' swallow almost the entire bar while 'rent', 'taxes', and 'mars' collapse toward zero. Now drag temperature up toward two point zero: the sharp spike melts down, and even unlikely words gain noticeable probability mass. Notice that the underlying logits never changed — only how decisively we pick among them.",
        visual: {
          type: "bars",
          title: "Interactive Softmax: drag Temperature T to reshape probabilities",
          max: 100,
          unit: "%",
          items: [
            { label: "'bill' (3.2)", value: 76, logit: 3.2, color: "#4ade80", note: "76.0%" },
            { label: "'rent' (1.8)", value: 19, logit: 1.8, color: "#38bdf8", note: "18.7%" },
            { label: "'taxes' (0.4)", value: 5, logit: 0.4, color: "#fbbf24", note: "4.6%" },
            { label: "'music' (-0.6)", value: 2, logit: -0.6, color: "#a78bfa", note: "1.7%" },
            { label: "'mars' (-1.5)", value: 1, logit: -1.5, color: "#fb7185", note: "0.7%" }
          ],
          interactive: {
            label: "Temperature T",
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
        title: "Choosing temperature in production apps",
        caption: "Use near-zero T for deterministic JSON and code; use moderate T when you want varied prose.",
        narration: "In production AI engineering, temperature is a safety dial. For NoteEchoes JSON reminder extraction, SQL generation, or medical entity tagging, you want near-zero temperature — zero point zero to zero point two — so the model reliably picks the most probable structured token. For brainstorming or creative writing, zero point seven to zero point nine adds helpful variety. One failure mode to test: never literally divide by T equals zero in code — handle T equals zero explicitly with argmax, and watch out for high T breaking JSON syntax.",
        visual: {
          type: "compare",
          left: {
            title: "Low T (0.0 – 0.2)",
            badge: "Structured & Exact",
            color: "#4ade80",
            points: [
              "NoteEchoes JSON reminder extraction",
              "SQL, tool-call arguments, unit tests",
              "Use argmax for T = 0 (never divide by 0!)"
            ]
          },
          right: {
            title: "Higher T (0.7 – 1.1)",
            badge: "Diverse & Creative",
            color: "#fbbf24",
            points: [
              "Brainstorming, stories, varied replies",
              "Pair with top-p to trim weird tail tokens",
              "Test: high T can emit broken JSON brackets"
            ]
          }
        }
      }
    ]
  },

  /* =========================================================================
     CHAPTER 04 — The neural language-model pipeline: from text to the next token
     ========================================================================= */
  {
    id: "04",
    orbitLesson: "04",
    part: "Make a model you can see",
    badge: "Chapter 04",
    accent: "#a78bfa",
    title: "The neural language-model pipeline: from text to the next token",
    duration: "~4 min",
    summary: "The complete neural language-model forward pass — from raw text to token IDs, embeddings, neural layers, logits, and next-token sampling — plus training vs. inference.",
    scenes: [
      {
        title: "Why memorizing exact phrases cannot generalize",
        caption: "Real language has endless fresh phrasings — a neural LM predicts next tokens using learned continuous vectors.",
        narration: "Think about how many ways someone can ask for a reminder: 'Pay the electric bill Friday' or 'Settle the power invoice Thursday'. If a system only memorized exact seen phrases, a brand-new wording would leave it completely stuck. A neural language model solves this from first principles: instead of storing exact sentences, it maps text into continuous vectors, blends context through neural layers, and predicts a probability distribution over every possible next token.",
        visual: {
          type: "compare",
          left: {
            title: "Exact Phrase Memorization",
            badge: "Breaks on New Phrasing",
            color: "#fb7185",
            points: [
              "'Pay electric bill' ≠ 'Settle power invoice'",
              "Cannot share meaning across related words",
              "Fails whenever a new combination appears"
            ]
          },
          right: {
            title: "Neural Language Model",
            badge: "Continuous Generalization",
            color: "#a78bfa",
            points: [
              "Maps tokens into dense meaning vectors",
              "Neural layers combine context smoothly",
              "Predicts next-token probabilities for any prompt"
            ]
          }
        }
      },
      {
        title: "The breakthrough: one unified neural pipeline",
        caption: "Every modern LLM — tiny or giant — runs the exact same six-stage neural forward pass.",
        narration: "Zoom out and look at the entire neural language-model pipeline on one screen. Stage one: raw text enters a tokenizer and becomes integer token IDs. Stage two: an embedding table turns each ID into a dense vector. Stage three: neural layers mix those vectors so each position absorbs context. Stage four: an output head projects the final context vector into one raw logit per vocabulary token. Stage five: softmax turns logits into probabilities. Stage six: we pick the next token.",
        visual: {
          type: "svg",
          markup: "<svg viewBox='0 0 640 225' role='img' aria-label='End to end neural language model pipeline'><rect x='14' y='66' width='86' height='74' rx='11' fill='#182430' stroke='#38bdf8' stroke-width='1.5'/><text x='57' y='96' text-anchor='middle' fill='#38bdf8' font-size='11' font-weight='700'>1. Text</text><text x='57' y='118' text-anchor='middle' fill='#f8fafc' font-size='10'>\"Remind me\"</text><line x1='102' y1='103' x2='122' y2='103' stroke='#38bdf8' stroke-width='2' class='v-dash'/><rect x='124' y='66' width='86' height='74' rx='11' fill='#182430' stroke='#fbbf24' stroke-width='1.5'/><text x='167' y='96' text-anchor='middle' fill='#fbbf24' font-size='11' font-weight='700'>2. IDs</text><text x='167' y='118' text-anchor='middle' fill='#f8fafc' font-size='10' font-family='ui-monospace,monospace'>[412, 502]</text><line x1='212' y1='103' x2='232' y2='103' stroke='#fbbf24' stroke-width='2' class='v-dash'/><rect x='234' y='66' width='90' height='74' rx='11' fill='#182430' stroke='#4ade80' stroke-width='1.5'/><text x='279' y='96' text-anchor='middle' fill='#4ade80' font-size='11' font-weight='700'>3. Embed</text><text x='279' y='118' text-anchor='middle' fill='#f8fafc' font-size='10'>Dense vecs</text><line x1='326' y1='103' x2='346' y2='103' stroke='#4ade80' stroke-width='2' class='v-dash'/><rect x='348' y='54' width='102' height='98' rx='12' fill='#182430' stroke='#a78bfa' stroke-width='2' class='v-pulse'/><text x='399' y='88' text-anchor='middle' fill='#a78bfa' font-size='11.5' font-weight='700'>4. Neural</text><text x='399' y='106' text-anchor='middle' fill='#a78bfa' font-size='11.5' font-weight='700'>Layers</text><text x='399' y='128' text-anchor='middle' fill='#cbd5e1' font-size='9.5'>Context → h_t</text><line x1='452' y1='103' x2='472' y2='103' stroke='#a78bfa' stroke-width='2' class='v-dash'/><rect x='474' y='66' width='68' height='74' rx='11' fill='#182430' stroke='#fb7185' stroke-width='1.5'/><text x='508' y='96' text-anchor='middle' fill='#fb7185' font-size='11' font-weight='700'>5. Logits</text><text x='508' y='118' text-anchor='middle' fill='#f8fafc' font-size='9.5'>Softmax</text><line x1='544' y1='103' x2='562' y2='103' stroke='#4ade80' stroke-width='2' class='v-dash'/><rect x='564' y='66' width='64' height='74' rx='11' fill='#0a0f15' stroke='#4ade80' stroke-width='1.8'/><text x='596' y='96' text-anchor='middle' fill='#4ade80' font-size='11' font-weight='700'>6. Next</text><text x='596' y='118' text-anchor='middle' fill='#f8fafc' font-size='11' font-weight='700'>\"to\"</text><text x='320' y='188' text-anchor='middle' fill='#94a3b8' font-size='11'>Every frontier model &amp; on-device MLX model runs this exact neural pipeline</text></svg>"
        }
      },
      {
        title: "Trace 'Remind me to' upward through the stack",
        caption: "Watch real token IDs turn into vectors, flow through neural layers, and emerge as a next-token distribution.",
        narration: "Let us trace the prefix 'Remind me to' moving from bottom to top. The tokenizer maps it to three IDs: 412, 502, and 284. The embedding table fetches three dense vectors. The neural layers combine those vectors so the last position summarizes 'the user is about to state an action'. Next, the linear vocabulary head scores all fifty thousand possible next tokens. Softmax converts those logits into probabilities — 'pay' leads at sixty-two percent, 'call' at twenty-one percent — and we sample 'pay'.",
        visual: {
          type: "layers",
          inputLabel: "Raw text: \"Remind me to\" → IDs [412, 502, 284]",
          outputLabel: "Sampled next token: \"pay\" (62%)",
          stack: [
            { label: "Softmax & Sampling", sub: "pay 62% · call 21% · email 9% · ...", color: "#4ade80" },
            { label: "Output Head (W_out · h_t)", sub: "Projects hidden vector → 50,257 vocabulary logits", color: "#fbbf24" },
            { label: "Neural Context Layers", sub: "Blends token vectors into context state h_t", color: "#a78bfa" },
            { label: "Embedding Table Lookup", sub: "3 token IDs → 3 dense vectors of size d", color: "#38bdf8" }
          ]
        }
      },
      {
        title: "The math: autoregressive next-token prediction",
        caption: "Generating a whole reply is just repeating the same next-token probability formula and appending each chosen token.",
        narration: "Why can a model that only predicts one single token write an entire paragraph? Because it runs in an autoregressive loop. At step t, the neural layers compress all previous tokens x less than t into a hidden vector h sub t. Multiplying by the output matrix W sub out produces one logit per vocabulary word, and softmax turns them into the probability distribution P of x sub t given x less than t. Pick 'pay', append it to the prompt, and run the exact same equation to predict 'the', then 'bill'.",
        formula: "P(x_t \\mid x_{<t}) = \\operatorname{softmax}\\big(W_{\\text{out}} \\mathbf{h}_t\\big)",
        formulaNote: "x_<t = all tokens so far; h_t = final neural context vector (e.g. 768 floats); W_out = output matrix (50,257 × 768) producing 50,257 next-token logits; softmax turns them into probabilities.",
        visual: {
          type: "svg",
          markup: "<svg viewBox='0 0 640 215' role='img' aria-label='Autoregressive generation loop appending tokens'><rect x='26' y='52' width='220' height='54' rx='12' fill='#182430' stroke='#38bdf8' stroke-width='1.5'/><text x='136' y='74' text-anchor='middle' fill='#94a3b8' font-size='10.5'>Context prefix x_&lt;t</text><text x='136' y='94' text-anchor='middle' fill='#f8fafc' font-size='12' font-family='ui-monospace,monospace'>\"Remind me to\" + \"pay\"</text><line x1='250' y1='79' x2='296' y2='79' stroke='#a78bfa' stroke-width='2.2' class='v-dash'/><rect x='300' y='44' width='134' height='70' rx='13' fill='#182430' stroke='#a78bfa' stroke-width='2' class='v-pulse'/><text x='367' y='74' text-anchor='middle' fill='#a78bfa' font-size='12' font-weight='700'>Neural LM</text><text x='367' y='94' text-anchor='middle' fill='#cbd5e1' font-size='10'>softmax(W_out h_t)</text><line x1='438' y1='79' x2='484' y2='79' stroke='#4ade80' stroke-width='2.2' class='v-dash'/><rect x='488' y='52' width='126' height='54' rx='12' fill='#0a0f15' stroke='#4ade80' stroke-width='1.8'/><text x='551' y='74' text-anchor='middle' fill='#4ade80' font-size='10.5' font-weight='700'>Sampled x_t</text><text x='551' y='94' text-anchor='middle' fill='#f8fafc' font-size='13' font-weight='700'>\"the\"</text><path d='M 551 110 L 551 164 Q 551 178 536 178 L 152 178 Q 136 178 136 164 L 136 112' fill='none' stroke='#fbbf24' stroke-width='2.2' class='v-dash'/><text x='344' y='168' text-anchor='middle' fill='#fbbf24' font-size='11.5' font-weight='700'>Append \"the\" to prompt &amp; repeat until &lt;EOS&gt;</text></svg>"
        }
      },
      {
        title: "Training vs. inference: same pipe, opposite jobs",
        caption: "Training adjusts weights to raise the true next token's probability; inference freezes weights and samples one token at a time.",
        narration: "One distinction saves hours of confusion: separating training from inference. Both use the exact same neural forward pass, yet their goals are opposites. During training, we already know the true next token from our dataset, so we score all positions in parallel, measure cross-entropy loss, and nudge the weights theta downhill. During inference, the weights theta are completely frozen. We feed a user's prompt, sample one token at a time, and stop when the model emits end-of-sequence.",
        visual: {
          type: "compare",
          left: {
            title: "Training Mode",
            badge: "Weights θ Change",
            color: "#fb7185",
            points: [
              "True next token is known from corpus",
              "Computes loss across all tokens in parallel",
              "Backpropagates gradients to update θ"
            ]
          },
          right: {
            title: "Inference Mode",
            badge: "Weights θ Frozen",
            color: "#4ade80",
            points: [
              "No ground-truth answer exists yet",
              "Samples 1 token per step in a loop",
              "Stops at <EOS> or max token limit"
            ]
          }
        }
      },
      {
        title: "Production impact & the compounding-error risk",
        caption: "Because every new token becomes input for the next step, one early mistake can steer the entire reply off course.",
        narration: "Every model you will ever deploy — from a compact 3-billion-parameter NoteEchoes model in Apple MLX to a frontier cloud model in vLLM — follows this exact neural pipeline. And knowing it reveals a crucial failure mode to test: error compounding. Because each sampled token is fed right back into x less than t, one wrong early token — like an unclosed quote in JSON or a misread date — shifts the entire future probability distribution. Always test long generations and constrain structured outputs.",
        visual: {
          type: "spotlight",
          icon: "🔁",
          headline: "One Neural Pipeline Powers Every Modern LLM",
          metrics: [
            { value: "6 Stages", label: "Text → IDs → Embed → Layers → Logits → Token", color: "#a78bfa" },
            { value: "Frozen θ", label: "Inference never mutates weights", color: "#4ade80" },
            { value: "Test!", label: "Early token mistakes compound in loops", color: "#fb7185" }
          ],
          chips: ["Autoregressive Loop", "Next-Token Distribution", "Train vs Inference", "MLX / vLLM"]
        }
      }
    ]
  },

  /* =========================================================================
     CHAPTER 05 — Turn text into tokens, then into embeddings
     ========================================================================= */
  {
    id: "05",
    orbitLesson: "05",
    part: "Make a model you can see",
    badge: "Chapter 05",
    accent: "#38bdf8",
    title: "Turn text into tokens, then into embeddings",
    duration: "~4 min",
    summary: "Why subword BPE tokenization beats raw characters and whole words, and how an embedding table turns arbitrary token IDs into dense meaning vectors.",
    scenes: [
      {
        title: "The Goldilocks problem of splitting text",
        caption: "Characters make sequences way too long; whole words explode vocabulary size and fail on unseen words.",
        narration: "How should we slice a sentence into numbers before feeding it to a neural network? Try characters first: only about one hundred symbols, so nothing is ever unknown — yet a ten-word reminder becomes sixty tokens long, forcing the model to waste layers re-learning how letters spell words. Now try whole words: sequences are short, yet the vocabulary explodes past a million entries, and a brand-new word like 'NoteEchoes' or 'unpayable' still crashes into an unknown-word bucket.",
        visual: {
          type: "compare",
          left: {
            title: "Character-Level",
            badge: "Too Fragmented",
            color: "#fbbf24",
            points: [
              "'unpayable' → 9 separate tokens",
              "Sequences become 4–6× longer & slower",
              "Model must re-learn spelling from scratch"
            ]
          },
          right: {
            title: "Whole-Word Level",
            badge: "Too Bloated",
            color: "#fb7185",
            points: [
              "Needs 500k–1M+ vocabulary entries",
              "'pay', 'paying', 'unpayable' share nothing",
              "New names like 'NoteEchoes' → <UNK>"
            ]
          }
        }
      },
      {
        title: "The breakthrough: subword BPE merges",
        caption: "Byte-Pair Encoding repeatedly merges the most frequent adjacent pieces until we hit a compact ~50k vocabulary.",
        narration: "Subword tokenization — like Byte-Pair Encoding, or BPE — finds the sweet spot right in the middle. Start with individual bytes or characters. Scan a massive text corpus, find the most frequent adjacent pair — say 'e' next to 'r' — and merge it into one new token 'er'. Repeat fifty thousand times. Common words like 'remind' and 'bill' merge into single tokens, while rare words like 'unpayable' cleanly split into reusable pieces: 'un', 'pay', and 'able'. Zero unknown words, compact sequences.",
        visual: {
          type: "svg",
          markup: "<svg viewBox='0 0 640 220' role='img' aria-label='BPE iterative subword merge steps'><text x='320' y='26' text-anchor='middle' fill='#94a3b8' font-size='11.5' font-weight='700'>Byte-Pair Encoding (BPE) merges frequent pairs bottom-up</text><rect x='30' y='44' width='580' height='36' rx='9' fill='#182430' stroke='#334155'/><text x='50' y='66' fill='#94a3b8' font-size='11' font-weight='700'>Step 0</text><text x='340' y='66' text-anchor='middle' fill='#cbd5e1' font-size='12' font-family='ui-monospace,monospace'>[u] [n] [p] [a] [y] [a] [b] [l] [e]   (9 chars)</text><line x1='320' y1='82' x2='320' y2='100' stroke='#38bdf8' stroke-width='2' class='v-dash'/><rect x='30' y='102' width='580' height='36' rx='9' fill='#182430' stroke='#38bdf8' stroke-width='1.3'/><text x='50' y='124' fill='#38bdf8' font-size='11' font-weight='700'>Merge</text><text x='340' y='124' text-anchor='middle' fill='#f8fafc' font-size='12' font-family='ui-monospace,monospace'>[un]  [pa] [y]  [ab] [le]   (frequent pairs fused)</text><line x1='320' y1='140' x2='320' y2='158' stroke='#4ade80' stroke-width='2' class='v-dash'/><rect x='30' y='160' width='580' height='42' rx='10' fill='#0a0f15' stroke='#4ade80' stroke-width='1.8' class='v-pulse'/><text x='50' y='185' fill='#4ade80' font-size='11' font-weight='700'>Final</text><text x='340' y='185' text-anchor='middle' fill='#4ade80' font-size='13' font-weight='700' font-family='ui-monospace,monospace'>[\"un\"]  [\"pay\"]  [\"able\"]   → 3 meaningful subwords!</text></svg>"
        }
      },
      {
        title: "Worked visual: text → IDs → embedding bars",
        caption: "Each subword gets an integer ID, which immediately fetches its learned dense meaning vector.",
        narration: "Look at the prompt 'Remind me: unpayable' passing through tokenization and embedding. Notice how common words like 'Remind' and ' me' stay whole — including the leading space — while 'unpayable' splits neatly into ' un', 'pay', and 'able'. Each piece maps to a fixed integer ID, like 1414 for 'pay'. Underneath each ID, those green and rose bars show its dense embedding vector: positive and negative floating-point coordinates the model learned during training.",
        visual: {
          type: "tokens",
          input: "Remind me: unpayable",
          items: [
            { text: "Remind", id: 412, vec: [0.8, -0.3, 0.6, 0.2] },
            { text: " me", id: 502, vec: [0.2, 0.7, -0.4, 0.5] },
            { text: ":", id: 25, vec: [-0.5, 0.1, 0.2, -0.6] },
            { text: " un", id: 555, vec: [-0.9, 0.4, -0.7, 0.3] },
            { text: "pay", id: 1414, vec: [0.7, 0.9, 0.3, -0.2] },
            { text: "able", id: 540, vec: [0.3, -0.5, 0.8, 0.4] }
          ],
          highlight: [3, 4, 5]
        }
      },
      {
        title: "The math: embedding lookup is just row indexing",
        caption: "Token ID #1414 is an address, not a quantity — we use it to grab row 1414 from a learned matrix E.",
        narration: "Here is a vital mathematical point: token ID 1414 is NOT twice as big as token ID 707. An ID is purely a street address. To convert that arbitrary integer into geometry, the model keeps a giant learned lookup table E with one row per vocabulary token and d columns of features. Fetching row 1414 is mathematically identical to multiplying a one-hot vector by E, yet in code it is an instant O of 1 memory read returning a dense d-dimensional vector.",
        formula: "\\mathbf{e}_t = E[\\text{id}_t] = \\mathbf{o}_{\\text{id}_t}^{\\top} E \\in \\mathbb{R}^{d}",
        formulaNote: "E is the learned V×d embedding matrix (e.g. 50,000 × 768); id_t is the token's integer ID; o is a one-hot selector vector. Row lookup returns e_t (768 floats) in O(1) time.",
        visual: {
          type: "matrix",
          left: { label: "One-Hot ID #2", shape: "1×4", rows: [["0", "0", "1", "0"]] },
          op: "×",
          right: { label: "Embedding Table E", shape: "4×3", rows: [["0.2", "-0.4", "0.1"], ["-0.6", "0.5", "0.8"], ["0.7", "0.9", "-0.2"], ["0.1", "0.3", "0.4"]] },
          result: { label: "Row #2 ('pay')", shape: "1×3", rows: [["0.7", "0.9", "-0.2"]] }
        }
      },
      {
        title: "How training organizes the embedding map",
        caption: "Gradients pull tokens used in similar contexts into tight geometric neighborhoods.",
        narration: "At the very start of training, every row of the embedding matrix E is random noise. Over billions of next-token predictions, gradient updates push words that appear in interchangeable contexts close together. Finance tokens like 'bill', 'rent', and 'invoice' cluster in one neighborhood; time words like 'Friday', 'tomorrow', and '5pm' cluster in another. Even better, because 'unpayable' shares the subword vector for 'pay', the model immediately recognizes its financial meaning.",
        visual: {
          type: "svg",
          markup: "<svg viewBox='0 0 640 220' role='img' aria-label='Learned embedding clusters in 2D space'><ellipse cx='185' cy='85' rx='105' ry='55' fill='rgba(74,222,128,0.1)' stroke='#4ade80' stroke-width='1.5' stroke-dasharray='5 4'/><text x='185' y='45' text-anchor='middle' fill='#4ade80' font-size='11' font-weight='700'>Finance Cluster</text><circle cx='140' cy='82' r='6' fill='#4ade80' class='v-pulse'/><text x='152' y='86' fill='#f8fafc' font-size='11.5'>bill</text><circle cx='195' cy='72' r='6' fill='#4ade80'/><text x='207' y='76' fill='#f8fafc' font-size='11.5'>rent</text><circle cx='165' cy='112' r='6' fill='#4ade80'/><text x='177' y='116' fill='#f8fafc' font-size='11.5'>invoice</text><circle cx='226' cy='102' r='6' fill='#38bdf8'/><text x='238' y='106' fill='#38bdf8' font-size='11.5' font-weight='700'>pay</text><ellipse cx='465' cy='135' rx='112' ry='58' fill='rgba(56,189,248,0.1)' stroke='#38bdf8' stroke-width='1.5' stroke-dasharray='5 4'/><text x='465' y='92' text-anchor='middle' fill='#38bdf8' font-size='11' font-weight='700'>Schedule / Time Cluster</text><circle cx='412' cy='125' r='6' fill='#38bdf8'/><text x='424' y='129' fill='#f8fafc' font-size='11.5'>Friday</text><circle cx='478' cy='120' r='6' fill='#38bdf8' class='v-pulse'/><text x='490' y='124' fill='#f8fafc' font-size='11.5'>5pm</text><circle cx='432' cy='162' r='6' fill='#38bdf8'/><text x='444' y='166' fill='#f8fafc' font-size='11.5'>tomorrow</text><line x1='240' y1='102' x2='405' y2='125' stroke='#fbbf24' stroke-width='1.5' class='v-dash'/><text x='324' y='104' text-anchor='middle' fill='#fbbf24' font-size='10.5'>Distinct directions</text></svg>"
        }
      },
      {
        title: "Real-world impact: token budgets & quirks",
        caption: "Tokenization directly sets your context limit, API bill, and why LLMs stumble on spelling or weird numbers.",
        narration: "In production, your tokenizer is silent infrastructure that governs cost and speed. Because attention scales with token count, a bloated tokenization in non-English scripts or messy JSON burns twice the memory and latency on both Apple Silicon MLX and cloud vLLM servers. One classic failure mode to test: token-boundary quirks. Because ' 5pm' with a leading space and '5pm' without one are different token IDs, and numbers like '10245' split arbitrarily, never expect raw tokenization to preserve exact character counts.",
        visual: {
          type: "spotlight",
          icon: "🧩",
          headline: "Subwords Compress Text · Embeddings Create Meaning",
          metrics: [
            { value: "~50k–128k", label: "Typical modern BPE vocab size", color: "#38bdf8" },
            { value: "O(1)", label: "Row lookup in embedding table E", color: "#4ade80" },
            { value: "Test!", label: "Leading spaces & number splits", color: "#fb7185" }
          ],
          chips: ["BPE Subwords", "Embedding Matrix E", "Token Cost", "Boundary Quirks"]
        }
      }
    ]
  },

  /* =========================================================================
     CHAPTER 06 — Loss and gradients: teach one number to improve
     ========================================================================= */
  {
    id: "06",
    orbitLesson: "06",
    part: "Make a model you can see",
    badge: "Chapter 06",
    accent: "#fb7185",
    title: "Loss and gradients: teach one number to improve",
    duration: "~4 min",
    summary: "Why cross-entropy loss heavily penalizes confident wrong guesses, what a gradient physically tells us, and how learning rate controls convergence vs. bounce.",
    scenes: [
      {
        title: "Why accuracy cannot train a neural network",
        caption: "Top-1 accuracy treats a near-miss (48%) and a disastrous miss (1%) identically — giving zero learning signal.",
        narration: "Suppose the true next token after 'Pay the electric...' is 'bill'. Model A gives 'bill' forty-eight percent probability — just barely losing to 'company' at fifty-two percent. Model B gives 'bill' one percent — wildly confident in the wrong word. If you grade both with top-one accuracy, both score zero percent. That flat yes-or-no grade gives no slope, no nuance, and no hint which weight change made the model warmer. We need a smooth ruler that rewards moving closer.",
        visual: {
          type: "bars",
          title: "Probability assigned to the true next token 'bill'",
          max: 100,
          items: [
            { label: "Model A (48%)", value: 48, color: "#4ade80", note: "Acc: 0% · Almost right!" },
            { label: "Model B (1%)", value: 4, color: "#fb7185", note: "Acc: 0% · Wildly wrong!" },
            { label: "Ideal (95%)", value: 95, color: "#38bdf8", note: "Acc: 100% · Target" }
          ]
        }
      },
      {
        title: "The breakthrough: negative log probability",
        caption: "Cross-entropy loss L = -ln(p) barely penalizes confident right answers, yet explodes when you are confidently wrong.",
        narration: "Meet cross-entropy loss: simply take the negative natural log of the probability the model assigned to the true answer. Look at the curve. If the model puts ninety percent on 'bill', minus natural log of zero point nine is a tiny zero point eleven — almost zero penalty. At fifty percent, loss is zero point six nine. Now drop down to one percent: loss rockets up to four point six one! Cross-entropy is mathematically a surprise meter that screams loudly whenever the model is confidently wrong.",
        visual: {
          type: "svg",
          markup: "<svg viewBox='0 0 640 220' role='img' aria-label='Cross-entropy negative log probability curve'><line x1='70' y1='182' x2='590' y2='182' stroke='#475569' stroke-width='1.5'/><line x1='70' y1='20' x2='70' y2='182' stroke='#475569' stroke-width='1.5'/><path d='M 84 28 C 102 96 165 142 325 162 C 430 173 510 179 575 181' fill='none' stroke='#fb7185' stroke-width='3.2'/><circle cx='88' cy='40' r='6.5' fill='#fb7185' class='v-pulse'/><text x='104' y='44' fill='#fb7185' font-size='11.5' font-weight='700'>p = 0.01 → Loss = 4.61 (HUGE penalty!)</text><circle cx='325' cy='162' r='6' fill='#fbbf24'/><text x='336' y='150' fill='#fbbf24' font-size='11.5' font-weight='700'>p = 0.50 → Loss = 0.69</text><circle cx='528' cy='179' r='6.5' fill='#4ade80'/><text x='528' y='162' text-anchor='middle' fill='#4ade80' font-size='11.5' font-weight='700'>p = 0.90 → 0.11</text><text x='330' y='204' text-anchor='middle' fill='#94a3b8' font-size='11.5'>Probability p assigned to the true token →</text><text x='24' y='105' text-anchor='middle' fill='#94a3b8' font-size='11.5' transform='rotate(-90 24 105)'>Loss = -ln(p)</text></svg>"
        }
      },
      {
        title: "Worked visual: following the slope downhill",
        caption: "The derivative measures the local tilt of the loss bowl — telling each weight which direction lowers the error.",
        narration: "Once we have a smooth loss curve, picture a single model weight theta as a marble sitting on a hillside. How does the marble know whether to roll left or right? Compute the derivative — the local slope of the curve right underneath it. If the slope tilts upward to the right, stepping left lowers the loss. If the slope tilts downward to the right, stepping right lowers the loss. Steep hills produce big gradients; flat valleys produce tiny gradients, naturally slowing the marble near the bottom.",
        visual: {
          type: "curve",
          kind: "loss_ball",
          xLabel: "Weight θ",
          yLabel: "Loss L(θ)",
          annotation: "Negative gradient always points downhill"
        }
      },
      {
        title: "The math: loss and one concrete gradient step",
        caption: "Subtract learning rate times slope from the weight — plug in real numbers and watch loss drop immediately.",
        narration: "Put both ideas together into the heartbeat of deep learning: cross-entropy loss L equals minus natural log of p sub y-star, followed by the gradient descent update theta-new equals theta minus eta times partial L over partial theta. Let us plug in concrete numbers on a simple bowl L equals theta squared. Start at theta equals two point zero, where the slope is plus four point zero. With learning rate eta equals zero point one, theta-new equals two point zero minus zero point four, which is one point six. Loss immediately drops from four point zero to two point five six.",
        formula: "L = -\\ln(p_{y^*}), \\qquad \\theta_{\\text{new}} = \\theta - \\eta \\frac{\\partial L}{\\partial \\theta}",
        formulaNote: "p_{y*} = predicted prob of true token; η = learning rate; ∂L/∂θ = local slope. Worked on L=θ²: θ=2.0, slope=+4.0, η=0.1 → θ_new = 2.0 − 0.1(4.0) = 1.6 (loss 4.00 → 2.56).",
        visual: {
          type: "svg",
          markup: "<svg viewBox='0 0 640 215' role='img' aria-label='Worked tangent line and gradient step from theta 2.0 to 1.6'><line x1='70' y1='178' x2='580' y2='178' stroke='#475569' stroke-width='1.5'/><line x1='220' y1='22' x2='220' y2='178' stroke='#334155' stroke-width='1.2' stroke-dasharray='4 4'/><path d='M 90 42 Q 220 296 470 30' fill='none' stroke='#38bdf8' stroke-width='3'/><line x1='352' y1='164' x2='472' y2='24' stroke='#fbbf24' stroke-width='2' stroke-dasharray='6 4'/><circle cx='424' cy='80' r='7.5' fill='#fb7185'/><text x='438' y='78' fill='#fb7185' font-size='11.5' font-weight='700'>θ = 2.0 (L = 4.00, slope = +4.0)</text><circle cx='382' cy='116' r='7.5' fill='#4ade80' class='v-pulse'/><text x='396' y='128' fill='#4ade80' font-size='11.5' font-weight='700'>θ_new = 1.6 (L = 2.56)</text><path d='M 418 88 L 388 110' stroke='#fbbf24' stroke-width='2.6' class='v-dash'/><text x='220' y='196' text-anchor='middle' fill='#94a3b8' font-size='11'>θ = 0 (minimum)</text><text x='424' y='196' text-anchor='middle' fill='#cbd5e1' font-size='11'>Step: −η·4.0 = −0.4</text></svg>"
        }
      },
      {
        title: "Turn the knob: learning rate η too high vs. right",
        caption: "Too tiny and training crawls forever; too huge and each step overshoots the valley and explodes.",
        narration: "Now turn the most sensitive knob in all of machine learning: the learning rate eta. If eta is too tiny, say ten to the minus seven, the marble barely budges and training stalls for days. If eta is too large, look at the rose zigzag: you step right past the bottom of the valley and land even higher up the opposite wall! On the next step the slope is steeper still, so you bounce wider and wider until loss hits infinity. A well-tuned learning rate glides smoothly into the green minimum.",
        visual: {
          type: "curve",
          kind: "lr_bounce",
          xLabel: "Weight θ",
          yLabel: "Loss L(θ)",
          annotation: "Tune η: crawl vs. converge vs. diverge"
        }
      },
      {
        title: "From one weight to billions of parameters",
        caption: "Pretraining a frontier LLM or LoRA-tuning NoteEchoes is just this exact loss + gradient step scaled up with AdamW.",
        narration: "What blows people's minds is that training a seventy-billion-parameter model — or fine-tuning a small NoteEchoes LoRA adapter on your MacBook — uses this exact same mechanism. Backpropagation simply applies the chain rule to compute the slope for every weight at once, and optimizers like AdamW adapt the step size per parameter. One failure mode to always monitor: sudden loss spikes or NaN gradients, which you prevent with learning-rate warmup and gradient clipping.",
        visual: {
          type: "spotlight",
          icon: "📉",
          headline: "Measure Surprise · Compute Slope · Step Downhill",
          metrics: [
            { value: "-ln(p)", label: "Cross-entropy next-token loss", color: "#fb7185" },
            { value: "θ − η∇L", label: "Universal weight update rule", color: "#4ade80" },
            { value: "Test!", label: "Warmup & grad-clip stop loss spikes", color: "#fbbf24" }
          ],
          chips: ["Cross-Entropy", "Gradient Descent", "Learning Rate", "AdamW & LoRA"]
        }
      }
    ]
  }
]);
