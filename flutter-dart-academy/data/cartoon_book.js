/**
 * cartoon_book.js — "Dash & Dart's Big Adventure"
 * An illustrated comic book for visual learners covering Dart & Flutter
 * with a mini-quiz at the end of every chapter.
 */

window.CARTOON_BOOK = [
  {
    chapter: 1,
    title: "The Three Magic Boxes",
    subtitle: "var, final, and const",
    color: "#2dd4bf",
    svg: `<svg viewBox="0 0 420 150" class="comic-svg" aria-label="Three Magic Boxes cartoon">
      <rect x="12" y="25" width="115" height="105" rx="14" fill="#132a3e" stroke="#2dd4bf" stroke-width="3"/>
      <text x="70" y="55" text-anchor="middle" fill="#2dd4bf" font-weight="800" font-size="16">var</text>
      <text x="70" y="82" text-anchor="middle" fill="#e2e8f0" font-size="12">Type locked!</text>
      <text x="70" y="102" text-anchor="middle" fill="#94a3b8" font-size="11">Value can change</text>

      <rect x="152" y="25" width="115" height="105" rx="14" fill="#1e2444" stroke="#38bdf8" stroke-width="3"/>
      <text x="210" y="55" text-anchor="middle" fill="#38bdf8" font-weight="800" font-size="16">final</text>
      <text x="210" y="82" text-anchor="middle" fill="#e2e8f0" font-size="12">Locked once</text>
      <text x="210" y="102" text-anchor="middle" fill="#94a3b8" font-size="11">at runtime</text>

      <rect x="292" y="25" width="115" height="105" rx="14" fill="#2d1f3d" stroke="#fbbf24" stroke-width="3"/>
      <text x="350" y="55" text-anchor="middle" fill="#fbbf24" font-weight="800" font-size="16">const</text>
      <text x="350" y="82" text-anchor="middle" fill="#e2e8f0" font-size="12">Frozen statue</text>
      <text x="350" y="102" text-anchor="middle" fill="#94a3b8" font-size="11">before app runs!</text>
    </svg>`,
    story:
      "Dash the Bluebird found three magic boxes in Dartland! The `var` box lets you swap toys inside, as long as they're the SAME kind of toy. The `final` box snaps shut the moment you put one toy in at runtime. And the `const` box? It's carved out of solid gold before the app even wakes up!",
    bubble: "Dash says: 'Use const for widgets that never change—Flutter skips rebuilding them!'",
    quiz: {
      prompt: "Which box should you use for `DateTime.now()` (which is only known when the app runs)?",
      options: ["`final`", "`const`", "Neither—Dart has no boxes"],
      answer: 0,
      why: "`DateTime.now()` is computed at runtime, so `final` works and `const` would fail to compile!",
    },
  },
  {
    chapter: 2,
    title: "The Cookie-Cutter Factory",
    subtitle: "Classes, Objects, Lists, Sets & Maps",
    color: "#38bdf8",
    svg: `<svg viewBox="0 0 420 150" class="comic-svg" aria-label="Cookie Cutter Factory cartoon">
      <rect x="20" y="25" width="150" height="100" rx="16" fill="#17203a" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>
      <text x="95" y="60" text-anchor="middle" fill="#38bdf8" font-weight="800" font-size="15">class Cookie</text>
      <text x="95" y="85" text-anchor="middle" fill="#94a3b8" font-size="12">(The Blueprint)</text>
      <path d="M182 75 L230 75" stroke="#fbbf24" stroke-width="4" marker-end="url(#arrow)"/>
      <circle cx="290" cy="75" r="38" fill="#fbbf24" opacity="0.2" stroke="#fbbf24" stroke-width="3"/>
      <text x="290" y="72" text-anchor="middle" fill="#fde68a" font-weight="800" font-size="13">Object</text>
      <text x="290" y="90" text-anchor="middle" fill="#fde68a" font-size="11">Cookie('Choco')</text>
    </svg>`,
    story:
      "A `class` is just a cookie-cutter—you can't eat a cookie-cutter! When you call `Cookie('Choco')`, the factory stamps out a real `Object` you can hold. Need to store them? `List` lines them up in order, `Set` kicks out duplicates, and `Map` gives each cookie a nametag!",
    bubble: "Dart says: 'One class blueprint can stamp out a million Objects!'",
    quiz: {
      prompt: "If you want to store user IDs with ZERO duplicates allowed, which collection do you pick?",
      options: ["`Set` (`{1, 2, 3}`)", "`List` (`[1, 2, 3]`)", "`String`"],
      answer: 0,
      why: "`Set` automatically rejects duplicates and checks membership in O(1)!",
    },
  },
  {
    chapter: 3,
    title: "The Bouncer at Null Club",
    subtitle: "Sound Null Safety (?, ?., ??, !)",
    color: "#a78bfa",
    svg: `<svg viewBox="0 0 420 150" class="comic-svg" aria-label="Null Club Bouncer cartoon">
      <rect x="20" y="25" width="170" height="100" rx="14" fill="#1e1b3a" stroke="#a78bfa" stroke-width="3"/>
      <text x="105" y="58" text-anchor="middle" fill="#ddd6fe" font-weight="800" font-size="15">String name</text>
      <text x="105" y="84" text-anchor="middle" fill="#34d399" font-size="12">✓ VIP: Never null!</text>
      <rect x="225" y="25" width="175" height="100" rx="14" fill="#2a1628" stroke="#fb7185" stroke-width="3"/>
      <text x="312" y="58" text-anchor="middle" fill="#fda4af" font-weight="800" font-size="15">String? nick</text>
      <text x="312" y="84" text-anchor="middle" fill="#fbbf24" font-size="12">? Maybe null — check ?.</text>
    </svg>`,
    story:
      "At Null Club, the bouncer is strict! `String` guests ALWAYS have an ID—they can never be `null`. `String?` guests have a question mark badge, meaning 'maybe empty.' Use `?.` to knock politely, or `?? 'Guest'` to hand them a spare nametag!",
    bubble: "Dash says: 'Avoid ! unless you are 100% sure—otherwise it throws a tantrum at runtime!'",
    quiz: {
      prompt: "What does `nick ?? 'Dash'` return when `nick` is `null`?",
      options: ["`'Dash'`", "`null`", "Crashes the app"],
      answer: 0,
      why: "`??` is the null-coalescing operator: if the left side is `null`, it uses the right side.",
    },
  },
  {
    chapter: 4,
    title: "Dash's Widget Blueprint",
    subtitle: "MaterialApp, Scaffold, Stateless vs Stateful",
    color: "#38bdf8",
    svg: `<svg viewBox="0 0 420 150" class="comic-svg" aria-label="Widget Blueprint cartoon">
      <rect x="40" y="15" width="340" height="120" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
      <text x="210" y="38" text-anchor="middle" fill="#38bdf8" font-weight="800" font-size="13">MaterialApp (The Building)</text>
      <rect x="65" y="48" width="290" height="75" rx="12" fill="#17203a" stroke="#2dd4bf" stroke-width="2"/>
      <text x="210" y="70" text-anchor="middle" fill="#2dd4bf" font-weight="700" font-size="13">Scaffold (Your Room)</text>
      <rect x="90" y="80" width="240" height="32" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
      <text x="210" y="101" text-anchor="middle" fill="#fde68a" font-size="12">body: Text('Hello Flutter!')</text>
    </svg>`,
    story:
      "In Flutterland, EVERYTHING is a Widget! `MaterialApp` is the whole apartment building (theme & navigation). `Scaffold` is your room (`AppBar`, `body`, `FloatingActionButton`). `StatelessWidget` is a poster on the wall; `StatefulWidget` is a scoreboard that updates when you tap `setState()`!",
    bubble: "Dash says: 'Widgets are cheap blueprints—don't be afraid to compose lots of small ones!'",
    quiz: {
      prompt: "Which widget gives a screen its `AppBar`, `body`, and `FloatingActionButton`?",
      options: ["`Scaffold`", "`Container`", "`Text`"],
      answer: 0,
      why: "`Scaffold` provides the standard Material Design visual layout structure for a screen.",
    },
  },
  {
    chapter: 5,
    title: "The Strict Tailor's Tape Measure",
    subtitle: "Constraints go down, sizes go up, parent sets position",
    color: "#fbbf24",
    svg: `<svg viewBox="0 0 420 150" class="comic-svg" aria-label="Strict Tailor cartoon">
      <rect x="30" y="20" width="130" height="45" rx="10" fill="#17203a" stroke="#38bdf8" stroke-width="2"/>
      <text x="95" y="47" text-anchor="middle" fill="#38bdf8" font-weight="700" font-size="13">Parent</text>
      <rect x="260" y="85" width="130" height="45" rx="10" fill="#17203a" stroke="#2dd4bf" stroke-width="2"/>
      <text x="325" y="112" text-anchor="middle" fill="#2dd4bf" font-weight="700" font-size="13">Child</text>
      <path d="M165 35 L285 80" stroke="#fbbf24" stroke-width="3"/>
      <text x="240" y="45" fill="#fbbf24" font-size="11" font-weight="700">1. Constraints ↓</text>
      <path d="M255 110 L135 68" stroke="#34d399" stroke-width="3"/>
      <text x="155" y="112" fill="#34d399" font-size="11" font-weight="700">2. Sizes ↑</text>
    </svg>`,
    story:
      "The Strict Tailor (Parent) hands a tape measure down to the Child: 'You can be up to 300px wide!' The Child picks 180px and reports back up. Then the Parent pins the Child on the wall. If you put a `ListView` inside a `Column` without `Expanded`, the tailor's tape measure stretches to infinity and crashes!",
    bubble: "Dash says: 'Constraints go down, sizes go up, parent sets position!'",
    quiz: {
      prompt: "How do you fix a `ListView` crashing inside a `Column` with unbounded height?",
      options: ["Wrap `ListView` in `Expanded`", "Remove `Column`", "Add `const`"],
      answer: 0,
      why: "`Expanded` gives `ListView` bounded height equal to the remaining `Column` space.",
    },
  },
  {
    chapter: 6,
    title: "The Three Trees & The Coffee Buzzer",
    subtitle: "Widget/Element/RenderObject + Future, Stream & Isolate",
    color: "#34d399",
    svg: `<svg viewBox="0 0 420 150" class="comic-svg" aria-label="Three Trees cartoon">
      <rect x="16" y="30" width="115" height="90" rx="12" fill="#17203a" stroke="#38bdf8" stroke-width="2"/>
      <text x="73" y="65" text-anchor="middle" fill="#38bdf8" font-weight="800" font-size="13">Widget</text>
      <text x="73" y="88" text-anchor="middle" fill="#94a3b8" font-size="11">Blueprint</text>
      <rect x="152" y="30" width="115" height="90" rx="12" fill="#17203a" stroke="#2dd4bf" stroke-width="2"/>
      <text x="209" y="65" text-anchor="middle" fill="#2dd4bf" font-weight="800" font-size="13">Element</text>
      <text x="209" y="88" text-anchor="middle" fill="#94a3b8" font-size="11">Site Manager</text>
      <rect x="288" y="30" width="115" height="90" rx="12" fill="#17203a" stroke="#34d399" stroke-width="2"/>
      <text x="345" y="65" text-anchor="middle" fill="#34d399" font-weight="800" font-size="13">RenderObject</text>
      <text x="345" y="88" text-anchor="middle" fill="#94a3b8" font-size="11">Painter</text>
    </svg>`,
    story:
      "Behind every screen are Three Trees: the **Widget** (blueprint), the **Element** (site manager who keeps `State` alive), and the **RenderObject** (painter who draws pixels). Meanwhile, `Future` is a coffee buzzer (1 cup), `Stream` is a sushi belt (many plates), and `Isolate.run()` is a separate kitchen for heavy math!",
    bubble: "Dash says: 'Now you know how Flutter works from the very first line to 120fps!'",
    quiz: {
      prompt: "Which tree actually holds `State` and implements `BuildContext`?",
      options: ["The `Element` tree", "The `Widget` tree", "The `RenderObject` tree"],
      answer: 0,
      why: "`Element` persists across rebuilds, holds `State`, and implements `BuildContext`.",
    },
  },
  {
    chapter: 7,
    title: "The Train Timetable & Form Guard",
    subtitle: "GoRouter Navigation & Form Validation",
    color: "#60a5fa",
    svg: `<svg viewBox="0 0 420 150" class="comic-svg" aria-label="GoRouter and Form cartoon">
      <rect x="20" y="30" width="170" height="90" rx="14" fill="#17203a" stroke="#60a5fa" stroke-width="3"/>
      <text x="105" y="65" text-anchor="middle" fill="#93c5fd" font-weight="800" font-size="14">GoRouter</text>
      <text x="105" y="90" text-anchor="middle" fill="#e2e8f0" font-size="12">'/orders/42' → Page</text>
      <rect x="230" y="30" width="170" height="90" rx="14" fill="#17203a" stroke="#2dd4bf" stroke-width="3"/>
      <text x="315" y="65" text-anchor="middle" fill="#5eead4" font-weight="800" font-size="14">GlobalKey&lt;FormState&gt;</text>
      <text x="315" y="90" text-anchor="middle" fill="#e2e8f0" font-size="12">validate() all fields!</text>
    </svg>`,
    story:
      "Dash's train station uses `GoRouter`: give it any URL like `/orders/42` and it builds the exact screen stack—even from deep links! Before passengers board, the Form Guard uses `GlobalKey<FormState>` to call `.validate()` on every `TextFormField` at once.",
    bubble: "Dash says: 'Always dispose your TextEditingControllers in dispose()!'",
    quiz: {
      prompt: "What does `_formKey.currentState!.validate()` do?",
      options: [
        "Runs every child `TextFormField.validator` inside the `Form`",
        "Navigates to the next screen automatically",
        "Clears all text controllers",
      ],
      answer: 0,
      why: "`GlobalKey<FormState>` lets the parent trigger validation on all descendant `TextFormField`s in one call.",
    },
  },
  {
    chapter: 8,
    title: "The Border Checkpoint",
    subtitle: "Connectivity, HTTP APIs & JSON Models",
    color: "#fb7185",
    svg: `<svg viewBox="0 0 420 150" class="comic-svg" aria-label="API Border Checkpoint cartoon">
      <rect x="18" y="35" width="115" height="80" rx="12" fill="#2a1628" stroke="#fb7185" stroke-width="2"/>
      <text x="75" y="70" text-anchor="middle" fill="#fda4af" font-weight="800" font-size="13">Raw JSON</text>
      <text x="75" y="90" text-anchor="middle" fill="#94a3b8" font-size="11">Map&lt;String, dynamic&gt;</text>
      <path d="M140 75 L180 75" stroke="#fbbf24" stroke-width="3"/>
      <rect x="185" y="35" width="100" height="80" rx="12" fill="#17203a" stroke="#fbbf24" stroke-width="2"/>
      <text x="235" y="70" text-anchor="middle" fill="#fde68a" font-weight="800" font-size="12">status == 200</text>
      <text x="235" y="90" text-anchor="middle" fill="#94a3b8" font-size="11">fromJson()</text>
      <path d="M292 75 L325 75" stroke="#34d399" stroke-width="3"/>
      <rect x="330" y="35" width="75" height="80" rx="12" fill="#132a24" stroke="#34d399" stroke-width="2"/>
      <text x="367" y="78" text-anchor="middle" fill="#6ee7b7" font-weight="800" font-size="13">User</text>
    </svg>`,
    story:
      "When data arrives from the internet, it's untyped raw JSON! At the Border Checkpoint, Dash checks `res.statusCode == 200`, wraps network calls in `try/catch` for offline errors, and converts the JSON into a typed `User.fromJson(...)` class.",
    bubble: "Dart says: 'Check Connectivity().onConnectivityChanged for instant offline banners!'",
    quiz: {
      prompt: "Why convert `jsonDecode(res.body)` into `User.fromJson(...)`?",
      options: [
        "For compile-time type safety and autocomplete instead of fragile string keys",
        "Because `Map` cannot be used in Dart",
        "To skip checking `statusCode`",
      ],
      answer: 0,
      why: "Typed models catch typos and missing fields at the API boundary before they reach your UI.",
    },
  },
  {
    chapter: 9,
    title: "The Time-Machine Test Lab",
    subtitle: "Widget Tests, pump() & pumpAndSettle()",
    color: "#c084fc",
    svg: `<svg viewBox="0 0 420 150" class="comic-svg" aria-label="Time Machine Test Lab cartoon">
      <rect x="30" y="30" width="160" height="90" rx="14" fill="#1e1b3a" stroke="#c084fc" stroke-width="3"/>
      <text x="110" y="65" text-anchor="middle" fill="#e9d5ff" font-weight="800" font-size="14">tester.pump()</text>
      <text x="110" y="90" text-anchor="middle" fill="#94a3b8" font-size="12">Advance 1 frame</text>
      <rect x="230" y="30" width="160" height="90" rx="14" fill="#17203a" stroke="#38bdf8" stroke-width="3"/>
      <text x="310" y="65" text-anchor="middle" fill="#bae6fd" font-weight="800" font-size="14">pumpAndSettle()</text>
      <text x="310" y="90" text-anchor="middle" fill="#94a3b8" font-size="12">Wait for animations</text>
    </svg>`,
    story:
      "In the Time-Machine Test Lab, YOU control the clock! `tester.pump()` steps forward one single frame—perfect for checking a loading spinner. `tester.pumpAndSettle()` fast-forwards until every animation finishes!",
    bubble: "Dash says: 'Never use pumpAndSettle() on an infinite spinner—it will wait forever!'",
    quiz: {
      prompt: "Which method advances just ONE frame in a Flutter widget test?",
      options: ["`tester.pump()`", "`tester.pumpAndSettle()`", "`runApp()`"],
      answer: 0,
      why: "`pump()` renders a single frame, while `pumpAndSettle()` loops until animations stop.",
    },
  },
  {
    chapter: 10,
    title: "Dash's 120fps Superpowers",
    subtitle: "CustomPainter, RepaintBoundary & MethodChannel",
    color: "#fbbf24",
    svg: `<svg viewBox="0 0 420 150" class="comic-svg" aria-label="120fps Superpowers cartoon">
      <rect x="25" y="30" width="170" height="90" rx="14" fill="#2d1f3d" stroke="#fbbf24" stroke-width="3"/>
      <text x="110" y="65" text-anchor="middle" fill="#fde68a" font-weight="800" font-size="14">CustomPainter</text>
      <text x="110" y="90" text-anchor="middle" fill="#94a3b8" font-size="12">shouldRepaint() == false</text>
      <rect x="225" y="30" width="170" height="90" rx="14" fill="#132a3e" stroke="#2dd4bf" stroke-width="3"/>
      <text x="310" y="65" text-anchor="middle" fill="#5eead4" font-weight="800" font-size="14">MethodChannel</text>
      <text x="310" y="90" text-anchor="middle" fill="#94a3b8" font-size="12">Dart ↔ Swift / Kotlin</text>
    </svg>`,
    story:
      "You've reached the summit! When you need custom 2D graphics, `CustomPainter` + `RepaintBoundary` keeps your canvas flying at 120fps. And when you need a native iOS/Android hardware feature, `MethodChannel` sends async messages straight to Swift or Kotlin!",
    bubble: "Dash says: 'You made it from hello world to Flutter Architect—now go ship something amazing!'",
    quiz: {
      prompt: "How does `CustomPainter` avoid redrawing the canvas when nothing changed?",
      options: [
        "Return `false` from `shouldRepaint(oldDelegate)`",
        "Call `setState()` inside `paint()`",
        "Use `GlobalKey`",
      ],
      answer: 0,
      why: "Returning `false` when inputs haven't changed skips re-recording canvas draw commands.",
    },
  },
];
