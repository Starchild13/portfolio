/**
 * curriculum_extra.js — Stories, Official Docs, Code Lab (Match & Add Comments),
 * Portfolio Project Quizzes (starchild13), and Post-Interview Exercises.
 */

window.ACADEMY_EXTRA = {
  docsByTrack: {
    "stage-1-dart-basics": {
      label: "Dart Tour: Variables & Functions",
      url: "https://dart.dev/language/variables",
      story:
        "Think of `var` as a sealed shipping box whose label is printed the moment you pack it. `final` is a locker you can only lock once. `const` is a statue carved at the factory before the app even ships.",
      legend: "Filip Hráček (Flutter Team): 'Use const wherever the compiler lets you—it turns runtime work into zero-cost compile-time identity.'",
      rhyme: "var locks the type, final locks the name, const locks the value before you start the game!",
    },
    "stage-2-oop-null": {
      label: "Dart Sound Null Safety",
      url: "https://dart.dev/null-safety",
      story:
        "Null safety is a nightclub bouncer: `String` means you MUST have a valid ID to enter; `String?` means you're on the 'maybe' list and every room checks `?.` or `??` before letting you act.",
      legend: "Bob Nystrom (Dart Team): 'Null safety shifts null-reference bugs from 2 AM production crashes to instant red squiggles in your IDE.'",
      rhyme: "Question mark means maybe, double-question saves the day; dot-question checks safely so your app won't crash away!",
    },
    "stage-3-first-ui": {
      label: "Flutter Widget Catalog",
      url: "https://docs.flutter.dev/ui/widgets",
      story:
        "`MaterialApp` is the whole apartment building (shared power, hallways, theme). `Scaffold` is your individual apartment (kitchen, living room, floating action button).",
      legend: "Craig Labenz (Flutter DevRel): 'Everything is a widget—but remember widgets are just cheap blueprints, not the pixels themselves.'",
      rhyme: "MaterialApp is the building, Scaffold is the room; Stateless stays still, Stateful lets changes bloom!",
    },
    "stage-4-layout": {
      label: "Understanding Constraints",
      url: "https://docs.flutter.dev/ui/layout/constraints",
      story:
        "The Strict Tailor: The Parent hands down a tape measure ('You must be between 0 and 300px wide'). The Child picks its size ('I'll be 180px'). Then the Parent decides where to pin it on the wall.",
      legend: "Marcelo Glasberg & Flutter Docs: 'Constraints go down. Sizes go up. Parent sets position. Memorize those 9 words and 90% of layout bugs vanish.'",
      rhyme: "Constraints go down, sizes go up, parent picks the spot—wrap ListView in Expanded so your Column won't get hot!",
    },
    "stage-5-async-state": {
      label: "Dart Async & State Management",
      url: "https://docs.flutter.dev/data-and-backend/state-mgmt/intro",
      story:
        "A `Future` is ordering one coffee and getting a buzzer. A `Stream` is a sushi conveyor belt—plates keep arriving over time until the kitchen closes.",
      legend: "Remi Rousselet (Creator of Provider & Riverpod): 'Keep state as local as possible, and lift it only as high as the lowest common ancestor that needs it.'",
      rhyme: "Future gives one, Stream gives a flow; check if it's mounted before you pop or go!",
    },
    "stage-6-architecture": {
      label: "Flutter Architectural Overview",
      url: "https://docs.flutter.dev/resources/architectural-overview",
      story:
        "The Architect (Widget) draws a new blueprint every frame. The Site Manager (Element) compares the new blueprint to the old one and keeps the building standing. The Painter (RenderObject) only repaints the wall that changed.",
      legend: "Ian Hickson (Flutter Co-Founder): 'The Element tree is why Flutter can rebuild thousands of Widgets per second at 120fps without breaking a sweat.'",
      rhyme: "Widget is the plan, Element's the glue, RenderObject paints the pixels just for you!",
    },
    "stage-7-nav-forms": {
      label: "Flutter Navigation & Forms",
      url: "https://docs.flutter.dev/ui/navigation",
      story:
        "Declarative routing (`GoRouter`) is like a train timetable: given any URL, the app knows the exact stack of stations to display—no matter how the user arrived.",
      legend: "Flutter Docs: 'Use Form + GlobalKey<FormState> to validate all fields together, and always dispose TextEditingControllers.'",
      rhyme: "GlobalKey checks the Form, GoRouter maps the track; dispose your controllers so no memory leaks come back!",
    },
    "stage-8-testing-prod": {
      label: "Testing & Performance Profiling",
      url: "https://docs.flutter.dev/testing/overview",
      story:
        "Widget tests are a time machine: `tester.pump()` steps forward one frame at a time so you can inspect loading states, animations, and taps deterministically.",
      legend: "Majid Hajian (Flutter GDE): 'Fast, deterministic widget tests give you the confidence to refactor production apps every single day.'",
      rhyme: "pump() ticks a single frame, pumpAndSettle() waits till done; test your widgets early so production bugs are none!",
    },
    "stage-9-api-screens": {
      label: "Networking & Fetch Data",
      url: "https://docs.flutter.dev/cookbook/networking/fetch-data",
      story:
        "Your API layer is a border checkpoint: raw JSON (`Map<String, dynamic>`) is checked, validated (`statusCode == 200`), and converted into a typed Dart passport (`User.fromJson`) before entering your UI screens.",
      legend: "Flutter Docs: 'Always handle loading, error, and offline states explicitly—never assume the network is fast or reliable.'",
      rhyme: "Check the status 200, decode into a class; guard with try and catch so offline errors pass!",
    },
  },

  codeChallenges: [
    {
      id: "cc-s1",
      stage: "Stage 1: Dart Foundations",
      title: "Variables, Final & Arrow Functions",
      docUrl: "https://dart.dev/language/functions",
      lines: [
        { code: "const double taxRate = 0.15;", comment: "Compile-time constant known before the app runs" },
        { code: "final createdAt = DateTime.now();", comment: "Single-assignment variable computed at runtime" },
        { code: "double calcTotal(double price) => price * (1 + taxRate);", comment: "Single-expression arrow function returning a double" },
      ],
    },
    {
      id: "cc-s2",
      stage: "Stage 2: Null Safety & OOP",
      title: "Safe Null Handling & Fallback",
      docUrl: "https://dart.dev/null-safety/understanding-null-safety",
      lines: [
        { code: "String? nickname;", comment: "Nullable String that can hold text or null" },
        { code: "final len = nickname?.length ?? 0;", comment: "Safely reads length or falls back to 0 if null" },
        { code: "nickname ??= 'DartDev';", comment: "Assigns 'DartDev' only if nickname is currently null" },
      ],
    },
    {
      id: "cc-s3",
      stage: "Stage 3: First Flutter UI",
      title: "StatelessWidget & Scaffold",
      docUrl: "https://docs.flutter.dev/ui/widgets/material",
      lines: [
        { code: "class HomeScreen extends StatelessWidget {", comment: "Immutable widget with no internal mutable State" },
        { code: "  const HomeScreen({super.key});", comment: "Const constructor enabling rebuild short-circuiting" },
        { code: "  Widget build(BuildContext context) => Scaffold(", comment: "Describes the screen skeleton using BuildContext" },
      ],
    },
    {
      id: "cc-s4",
      stage: "Stage 4: Layout & Constraints",
      title: "Preventing Row Overflow with Expanded",
      docUrl: "https://docs.flutter.dev/ui/layout/constraints",
      lines: [
        { code: "Row(children: [", comment: "Lays out children horizontally with unbounded main-axis width" },
        { code: "  const Icon(Icons.star),", comment: "Fixed-size leading icon skipped during rebuilds" },
        { code: "  Expanded(child: Text(longTitle)),", comment: "Tightly bounds Text width to remaining Row space" },
      ],
    },
    {
      id: "cc-s5",
      stage: "Stage 5: Async & State",
      title: "Safe Async Call with Mounted Guard",
      docUrl: "https://docs.flutter.dev/cookbook/networking/fetch-data",
      lines: [
        { code: "Future<void> save() async {", comment: "Asynchronous method returning a Future" },
        { code: "  await api.postData();", comment: "Pauses this function without blocking the UI thread" },
        { code: "  if (!mounted) return;", comment: "Guards against using context after widget disposal" },
      ],
    },
    {
      id: "cc-s6",
      stage: "Stage 6: Under the Hood",
      title: "Preserving State with ValueKey",
      docUrl: "https://docs.flutter.dev/development/ui/widgets-intro#keys",
      lines: [
        { code: "ListView.builder(", comment: "Lazily builds only visible list items on screen" },
        { code: "  itemCount: items.length,", comment: "Tells the sliver viewport total item count" },
        { code: "  itemBuilder: (_, i) => TodoTile(key: ValueKey(items[i].id)),", comment: "Pins each Element/State to its item ID across reorders" },
      ],
    },
    {
      id: "cc-s7",
      stage: "Stage 7: Navigation & Forms",
      title: "Validating a Form with GlobalKey",
      docUrl: "https://docs.flutter.dev/cookbook/forms/validation",
      lines: [
        { code: "final _formKey = GlobalKey<FormState>();", comment: "Creates a handle to access FormState from above" },
        { code: "if (_formKey.currentState!.validate()) {", comment: "Runs every child TextFormField validator" },
        { code: "  context.go('/success');", comment: "Declaratively navigates to the success route" },
      ],
    },
    {
      id: "cc-s8",
      stage: "Stage 8: Testing & Production",
      title: "Deterministic Widget Test",
      docUrl: "https://docs.flutter.dev/cookbook/testing/widget/introduction",
      lines: [
        { code: "await tester.pumpWidget(const MyApp());", comment: "Renders the root widget in the test environment" },
        { code: "await tester.tap(find.byIcon(Icons.add));", comment: "Simulates a user tap on the add icon" },
        { code: "await tester.pump();", comment: "Advances one frame to rebuild after the tap" },
      ],
    },
    {
      id: "cc-s9",
      stage: "Stage 9: Connectivity, APIs & Screens",
      title: "HTTP Request + Typed JSON Model",
      docUrl: "https://docs.flutter.dev/cookbook/networking/fetch-data",
      lines: [
        { code: "final res = await http.get(Uri.parse(url));", comment: "Sends an async HTTP GET request without blocking UI" },
        { code: "if (res.statusCode != 200) throw Exception('HTTP error');", comment: "Fails fast on non-200 server responses" },
        { code: "return Post.fromJson(jsonDecode(res.body));", comment: "Parses raw JSON into a type-safe Dart model" },
      ],
    },
  ],

  portfolioQuizzes: [
    {
      id: "pq-namer",
      project: "Namer (Flutter + Provider)",
      url: "https://starchild13.github.io/portfolio/",
      prompt: "In your **Namer** Flutter app (using `provider`), why do you use `context.watch<MyAppState>()` in `build()` vs `context.read<MyAppState>()` inside an `onPressed` callback?",
      options: [
        "`watch` subscribes the widget to rebuild when `notifyListeners()` fires; `read` fetches the state once without subscribing.",
        "`read` rebuilds the whole app; `watch` only works in `initState`.",
        "They are identical; `read` is just deprecated.",
        "`watch` persists data to local storage automatically.",
      ],
      answer: 0,
      meaning:
        "In an interview, explaining `watch` (subscribe in `build`) vs `read` (one-off action in callbacks) proves you understand `InheritedWidget` dependency registration and avoiding unnecessary rebuilds!",
    },
    {
      id: "pq-moodie",
      project: "moodie (Cross-Platform Flutter)",
      url: "https://starchild13.github.io/portfolio/",
      prompt: "For a cross-platform mood tracking app like **moodie**, how do you keep the UI responsive when saving or loading mood history?",
      options: [
        "Use `async`/`await` for disk/network I/O and cache the `Future` in `initState()` (or a controller) rather than calling it inside `build()`.",
        "Call `Future.wait` directly inside `build()` on every frame.",
        "Block `main()` until all history loads.",
        "Use `GlobalKey` for every mood card.",
      ],
      answer: 0,
      meaning:
        "Interviewers love hearing that you separate I/O (`async/await`) from `build()`, and never trigger side effects inside `build()`.",
    },
    {
      id: "pq-factor",
      project: "Factor_App (Dart Education App)",
      url: "https://starchild13.github.io/portfolio/",
      prompt: "In **Factor_App**, if you compute large prime factorizations on user input, what happens if it takes >16ms on the main Isolate—and how do you fix it?",
      options: [
        "It drops frames (jank); offload heavy CPU math to `await Isolate.run(() => factorize(n))`.",
        "Nothing happens; Dart `async` automatically uses all CPU cores.",
        "Wrap the math in `const`.",
        "Use `Expanded` around the `Text` widget.",
      ],
      answer: 0,
      meaning:
        "Connecting frame budget (16.6ms at 60fps / 8.3ms at 120fps) to `Isolate.run()` for CPU-bound work is a classic senior-level interview answer.",
    },
    {
      id: "pq-compose",
      project: "TickerBoard / Card-Studio (Compose → Flutter)",
      url: "https://starchild13.github.io/portfolio/",
      prompt: "You've built apps in both **Jetpack Compose** (`TickerBoard`, `Card-Studio`) and **Flutter** (`Namer`, `moodie`). How do their mental models compare?",
      options: [
        "Both are declarative (`UI = f(state)`): Compose uses `@Composable` functions + `remember`; Flutter uses immutable `Widget`s + `Element`/`State`.",
        "Compose is declarative while Flutter is XML-based imperative.",
        "Flutter has no state; Compose has no layout constraints.",
        "Both compile to JavaScript.",
      ],
      answer: 0,
      meaning:
        "Being able to bridge Jetpack Compose and Flutter in an interview makes you stand out immediately as a versatile cross-platform mobile engineer.",
    },
  ],

  postInterview: [
    {
      title: "Day 1–30: Profile Frame Jank with Flutter DevTools",
      tag: "Performance",
      summary: "Open the Performance overlay, spot shader compilation or >16ms `build()` spikes, and add `const` constructors + `RepaintBoundary`.",
      docUrl: "https://docs.flutter.dev/perf/ui-performance",
    },
    {
      title: "Day 31–60: Write Widget & Golden Tests",
      tag: "Testing",
      summary: "Use `testWidgets()` with `WidgetTester.pumpWidget()` and `expect(find.text(...), findsOneWidget)` to lock down regressions.",
      docUrl: "https://docs.flutter.dev/testing/overview",
    },
    {
      title: "Day 61–90: Audit Accessibility (Semantics) & Disposal",
      tag: "Production",
      summary: "Verify every `AnimationController`, `StreamSubscription`, and `TextEditingController` is disposed in `dispose()`, and add `Semantics` labels.",
      docUrl: "https://docs.flutter.dev/ui/accessibility-and-internationalization/accessibility",
    },
  ],

  inDepthRhymes: [
    {
      id: "idr-classes-objects",
      stage: "stage-2-oop-null",
      concept: "Classes & Objects",
      rhyme: "A Class is the cookie-cutter, the blueprint on the page; an Object is the cookie baked and placed upon the stage!",
      code: "class Car { final String model; Car(this.model); }\nfinal myCar = Car('Tesla'); // Object (instance)",
      meaning: "You define a `class` once with properties & methods, then instantiate as many `Object`s as you need.",
    },
    {
      id: "idr-data-types",
      stage: "stage-1-dart-basics",
      concept: "Dart Data Types (List, Map, Set)",
      rhyme: "List keeps order with brackets square, Set drops duplicates everywhere; Map pairs keys to values neat—curly braces make them complete!",
      code: "final list = [1, 2, 2];       // ordered\nfinal set = {1, 2};           // unique\nfinal map = {'id': 1};        // key -> value",
      meaning: "Pick `List` for ordered items, `Set` for O(1) uniqueness, and `Map` for key-value lookups.",
    },
    {
      id: "idr-widgets",
      stage: "stage-3-first-ui",
      concept: "Stateless vs Stateful Widgets",
      rhyme: "Stateless takes its props and draws without a care; Stateful holds a State object when changes fill the air!",
      code: "class Badge extends StatelessWidget { ... }\nclass Counter extends StatefulWidget { ... }",
      meaning: "`StatelessWidget` has no mutable `State`; `StatefulWidget` pairs with a `State<T>` class that calls `setState()`.",
    },
    {
      id: "idr-constraints",
      stage: "stage-4-layout",
      concept: "BoxConstraints & Expanded",
      rhyme: "Constraints go down, sizes go up, parent sets the spot; wrap ListView in Expanded so your Column won't get hot!",
      code: "Column(children: [Text('Top'), Expanded(child: ListView(...))])",
      meaning: "`Expanded` gives a child bounded flex space so scrollable widgets don't crash with unbounded height.",
    },
    {
      id: "idr-async-data",
      stage: "stage-5-async-state",
      concept: "Future, Stream & Isolate",
      rhyme: "Future brings one package when the wait is through; Stream's a river flowing values straight to you; Isolate's a separate room for heavy CPU!",
      code: "await fetchUser();              // Future\nawait for (final x in stream)   // Stream\nawait Isolate.run(heavyMath);   // Isolate",
      meaning: "Use `Future` for one-off async results, `Stream` for ongoing events, and `Isolate.run` for >16ms CPU work.",
    },
    {
      id: "idr-json-api",
      stage: "stage-9-api-screens",
      concept: "API Requests & JSON Models",
      rhyme: "Check status 200, decode the JSON string; pass it into fromJson so type-safety is king!",
      code: "if (res.statusCode == 200) {\n  return User.fromJson(jsonDecode(res.body));\n}",
      meaning: "Convert raw `Map<String, dynamic>` into typed Dart classes at the API boundary.",
    },
  ],
};
