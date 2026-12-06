/**
 * curriculum.js — Foundation-Up Dart & Flutter Learning Content
 *
 * Structured in 6 progressive stages from absolute Dart fundamentals
 * to production Flutter architecture & performance.
 */

window.ACADEMY_DATA = {
  tracks: [
    {
      id: "stage-1-dart-basics",
      stage: 1,
      name: "Stage 1: Dart Foundations",
      icon: "🧱",
      color: "#2dd4bf",
      tagline: "Variables (var/final/const), types, functions & named parameters",
    },
    {
      id: "stage-2-oop-null",
      stage: 2,
      name: "Stage 2: Null Safety & OOP",
      icon: "🛡️",
      color: "#38bdf8",
      tagline: "Nullable types (?, ??, ?.), classes, mixins & sealed classes",
    },
    {
      id: "stage-3-first-ui",
      stage: 3,
      name: "Stage 3: First Flutter UI",
      icon: "📱",
      color: "#a78bfa",
      tagline: "MaterialApp, Scaffold, Stateless vs Stateful & core widgets",
    },
    {
      id: "stage-4-layout",
      stage: 4,
      name: "Stage 4: Layout & Constraints",
      icon: "📐",
      color: "#fbbf24",
      tagline: "Row/Column, Expanded vs Flexible & BoxConstraints golden rule",
    },
    {
      id: "stage-5-async-state",
      stage: 5,
      name: "Stage 5: Async & App State",
      icon: "⚡",
      color: "#f472b6",
      tagline: "Future, Stream, FutureBuilder, lifting state & ValueNotifier",
    },
    {
      id: "stage-6-architecture",
      stage: 6,
      name: "Stage 6: Under the Hood",
      icon: "🌳",
      color: "#34d399",
      tagline: "Three Trees, Keys, BuildContext, InheritedWidget & Isolates",
    },
    {
      id: "stage-7-nav-forms",
      stage: 7,
      name: "Stage 7: Navigation & Forms",
      icon: "🧭",
      color: "#60a5fa",
      tagline: "Navigator/GoRouter, Form validation, controllers & JSON models",
    },
    {
      id: "stage-8-testing-prod",
      stage: 8,
      name: "Stage 8: Testing & Production",
      icon: "🚀",
      color: "#c084fc",
      tagline: "Widget tests, DevTools profiling, Semantics & MethodChannel",
    },
    {
      id: "stage-9-api-screens",
      stage: 9,
      name: "Stage 9: Connectivity, APIs & Screens",
      icon: "🌐",
      color: "#fb7185",
      tagline: "HTTP/REST requests, JSON models, offline state & full screens",
    },
  ],

  levels: [
    { name: "Stage 1: Dart Rookie", minXp: 0 },
    { name: "Stage 2: Null-Safety Scout", minXp: 140 },
    { name: "Stage 3: Widget Builder", minXp: 320 },
    { name: "Stage 4: Layout Whisperer", minXp: 560 },
    { name: "Stage 5: Async & State Pro", minXp: 850 },
    { name: "Stage 6: Flutter Architect", minXp: 1200 },
    { name: "Stage 7: App Shipper", minXp: 1600 },
    { name: "Stage 8: Principal Flutter Engineer", minXp: 2100 },
  ],

  quizzes: [
    // --- STAGE 1: DART FOUNDATIONS (VERY EASY -> FOUNDATIONS) ---
    {
      id: "q-s1-0a",
      track: "stage-1-dart-basics",
      difficulty: "Very Easy",
      type: "Output",
      prompt: "Where does every Dart & Flutter program start running, and what does this print?",
      code: `void main() {\n  String greeting = 'Hello, Dart!';\n  print(greeting);\n}`,
      options: [
        "Starts in `main()` and prints `Hello, Dart!`.",
        "Starts in `print()` and returns `void`.",
        "Fails because `main()` must return an `int`.",
        "Prints `greeting` literally.",
      ],
      answer: 0,
      meaning:
        "Every Dart CLI and Flutter app begins execution inside `void main()`. `print(...)` writes to the debug console.",
      proTip:
        "In Flutter, `main()` calls `runApp(const MyApp())` to launch your UI.",
    },
    {
      id: "q-s1-0b",
      track: "stage-1-dart-basics",
      difficulty: "Very Easy",
      type: "Concept",
      prompt: "Which basic Dart type holds `true` or `false`?",
      code: `bool isLoggedIn = true;\nint score = 10;\ndouble price = 4.99;`,
      options: [
        "`bool`",
        "`int`",
        "`double`",
        "`String`",
      ],
      answer: 0,
      meaning:
        "Dart's core primitive types are `bool` (`true`/`false`), `int` (whole numbers), `double` (decimals), and `String` (text).",
      proTip:
        "Use `num` only when a value can be either `int` or `double`.",
    },
    {
      id: "q-s1-0c",
      track: "stage-1-dart-basics",
      difficulty: "Very Easy",
      type: "Output",
      prompt: "What does this simple `if / else` and string interpolation print?",
      code: `int lives = 3;\nif (lives > 0) {\n  print('Keep playing! Lives: \$lives');\n} else {\n  print('Game Over');\n}`,
      options: [
        "`Keep playing! Lives: 3`",
        "`Keep playing! Lives: $lives`",
        "`Game Over`",
        "Compile error",
      ],
      answer: 0,
      meaning:
        "Putting `$variable` inside a Dart string (`'Lives: $lives'`) automatically inserts its value—no `+` concatenation needed!",
      proTip:
        "For expressions like `lives - 1`, wrap in braces: `'${lives - 1}'`.",
    },
    {
      id: "q-s1-1",
      track: "stage-1-dart-basics",
      difficulty: "Foundations",
      type: "Concept",
      prompt: "In Dart, how does `var` differ from `dynamic`?",
      code: `var name = 'Flutter';\nname = 42; // ❌ Compile error!\n\ndynamic anything = 'Flutter';\nanything = 42; // ✅ Compiles`,
      options: [
        "`var` infers a fixed static type (`String`) at initialization; `dynamic` turns off static type checking.",
        "`var` can change types at runtime; `dynamic` cannot.",
        "`var` is only for numbers; `dynamic` is only for strings.",
        "They are identical aliases.",
      ],
      answer: 0,
      meaning:
        "Dart is **statically typed**. When you write `var name = 'Flutter'`, Dart infers `String` once and locks it—so assigning `42` is caught at compile time. `dynamic` opts out of static type checks and defers errors to runtime.",
      proTip:
        "Prefer `var` (or explicit types on public APIs) and avoid `dynamic` unless parsing untyped JSON before converting to a typed model.",
    },
    {
      id: "q-s1-2",
      track: "stage-1-dart-basics",
      difficulty: "Foundations",
      type: "Concept",
      prompt: "What is the real difference between `final` and `const` in Dart?",
      code: `final now = DateTime.now();   // ✅\nconst now2 = DateTime.now();  // ❌ Compile error`,
      options: [
        "`final` can only be set once at runtime; `const` must be a compile-time constant.",
        "`final` is for local variables; `const` is only for top-level variables.",
        "`const` makes a variable mutable inside a class; `final` makes it global.",
        "There is no difference; `const` is just an older alias for `final`.",
      ],
      answer: 0,
      meaning:
        "`final` means single-assignment: its value can be computed at runtime (like `DateTime.now()`), and once assigned, the reference cannot change. `const` means deeply immutable and known at compile time—allowing Dart & Flutter to reuse identical instances in memory.",
      proTip:
        "In Flutter, `const SizedBox(height: 16)` is allocated once at compile time and skipped during widget rebuild diffing!",
    },
    {
      id: "q-s1-3",
      track: "stage-1-dart-basics",
      difficulty: "Foundations",
      type: "Concept",
      prompt: "Why do almost all Flutter widgets use **named parameters** (`{required this.title, this.color}`)?",
      code: `ElevatedButton(\n  onPressed: () {},\n  child: Text('Save'),\n)`,
      options: [
        "Named parameters make widget trees self-documenting and let optional parameters be provided in any order.",
        "Dart does not support positional parameters in constructors.",
        "Named parameters run faster on the GPU.",
        "Named parameters automatically make all fields `const`.",
      ],
      answer: 0,
      meaning:
        "Imagine reading `Button(true, false, 16, null, 'Save')`—impossible! Named parameters (`{...}`) label every argument at the call site, let you omit optional ones cleanly, and use `required` when a parameter is mandatory.",
      proTip:
        "Use `required` for essential inputs (`required this.onTap`) and default values (`this.padding = 16`) for optional ones.",
    },
    {
      id: "q-s1-4",
      track: "stage-1-dart-basics",
      difficulty: "Foundations",
      type: "Output",
      prompt: "What happens when you call `.add('C')` on a `final` List?",
      code: `final items = ['A', 'B'];\nitems.add('C');\nprint(items);`,
      options: [
        "Prints `[A, B, C]` — `final` freezes the variable reference, not the object's contents.",
        "Throws an `UnsupportedError` at runtime.",
        "Fails to compile because `final` objects are deeply immutable.",
        "Prints `[A, B]` silently ignoring `.add('C')`.",
      ],
      answer: 0,
      meaning:
        "`final` prevents reassigning `items = [...]`, NOT mutating the list object itself. To make the contents immutable at compile time, use `const items = ['A', 'B'];` (which throws `UnsupportedError` on `.add`), or `List.unmodifiable(...)` at runtime.",
      proTip:
        "Remember: `final` = immutable binding; `const` = deeply immutable value.",
    },
    {
      id: "q-s1-5",
      track: "stage-1-dart-basics",
      difficulty: "Foundations",
      type: "Concept",
      prompt: "What does the arrow syntax `=> expr` mean in Dart?",
      code: `int doubleIt(int x) => x * 2;`,
      options: [
        "Shorthand for `{ return expr; }` when a function body is a single expression.",
        "Creates an asynchronous `Future` automatically.",
        "Declares a pointer to a memory address.",
        "Only works inside `StatelessWidget`.",
      ],
      answer: 0,
      meaning:
        "`=>` (fat arrow) is simply concise syntax for `{ return expr; }`. You'll see it everywhere in Flutter for `build()` methods, `itemBuilder`s, and getters.",
      proTip:
        "You can only put a single expression after `=>` (no `if` statements or multiple lines—use `{ ... }` or a ternary `cond ? a : b` instead).",
    },

    // --- STAGE 2: NULL SAFETY & OOP ---
    {
      id: "q-s2-1",
      track: "stage-2-oop-null",
      difficulty: "Foundations",
      type: "Concept",
      prompt: "What does `String?` mean compared to `String` in Sound Null Safety?",
      code: `String title = 'Home';    // Never null\nString? subtitle = null;  // Might be null`,
      options: [
        "`String` can never hold `null`; `String?` explicitly allows either a `String` or `null`.",
        "`String?` is a slower legacy string type.",
        "`String` is nullable by default in Dart 3.",
        "`String?` converts `null` into `'null'` automatically.",
      ],
      answer: 0,
      meaning:
        "Sound Null Safety makes non-nullable the default: if a variable is `String`, the compiler *guarantees* it can never be `null` at runtime—eliminating an entire class of `NullPointerException` crashes.",
      proTip:
        "Use `??` to provide a fallback (`subtitle ?? 'No subtitle'`) and `?.` to safely access members (`subtitle?.length`).",
    },
    {
      id: "q-s2-2",
      track: "stage-2-oop-null",
      difficulty: "Intermediate",
      type: "Bug Hunt",
      prompt: "Why does this null-safe Dart code fail to compile?",
      code: `class UserProfile {\n  String? bio;\n  int getBioLength() {\n    if (bio != null) {\n      return bio.length; // ❌ Compile error!\n    }\n    return 0;\n  }\n}`,
      options: [
        "Public fields on a class aren't promoted after a null check because a subclass or getter could override `bio`.",
        "Dart does not support `!= null` checks inside class methods.",
        "`String?` does not have a `.length` property even when promoted.",
        "You must use `bio!.length` everywhere in Dart 3.",
      ],
      answer: 0,
      meaning:
        "Local variables promote automatically after `!= null`, because nothing outside the function can mutate them between the check and use. Class fields (`this.bio`) might be overridden by a getter! Copying to a local variable (`final bio = this.bio;`) enables safe type promotion.",
      proTip:
        "In Dart 3.2+, *private final* fields (`final String? _bio;`) CAN be promoted because Dart proves they cannot be overridden or mutated.",
    },
    {
      id: "q-s2-3",
      track: "stage-2-oop-null",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "When should you use `late` vs a nullable type (`T?`)?",
      code: `late final AnimationController _controller;\n\n@override\nvoid initState() {\n  super.initState();\n  _controller = AnimationController(vsync: this);\n}`,
      options: [
        "Use `late` when a non-nullable variable is guaranteed to be initialized before first read (e.g. in `initState`), avoiding unnecessary null checks.",
        "Use `late` whenever you want to skip initializing a variable completely.",
        "Use `late` for every field in a `StatelessWidget`.",
        "`late` makes a variable thread-safe across Isolates.",
      ],
      answer: 0,
      meaning:
        "`late` is a contract with the compiler: 'I promise to assign this before reading it.' It's ideal for `initState()` setup like `AnimationController`. Breaking that promise throws a `LateInitializationError` at runtime.",
      proTip:
        "Avoid `late` for optional data that might legitimately be absent (like API responses); use `T?` for those.",
    },
    {
      id: "q-s2-4",
      track: "stage-2-oop-null",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "What makes `sealed class` so valuable for Flutter state modeling (Dart 3+)?",
      code: `sealed class AuthState {}\nclass Loading extends AuthState {}\nclass Authenticated extends AuthState { final String uid; Authenticated(this.uid); }\nclass Error extends AuthState { final String msg; Error(this.msg); }`,
      options: [
        "The compiler knows every subtype in the same library, enabling exhaustive `switch` checks without a `default` branch.",
        "It automatically serializes the class to JSON.",
        "It prevents any class from ever extending `AuthState`, even in the same file.",
        "It makes all fields `const` automatically.",
      ],
      answer: 0,
      meaning:
        "`sealed` restricts subclassing to the same library. Because the set of subtypes is closed and known at compile time, `switch (state)` is exhaustiveness-checked: if you add `Unauthenticated` later, the compiler flags every `switch` you forgot to update.",
      proTip:
        "Pair `sealed class` with pattern matching in `build()`: `return switch (state) { Loading() => ..., Authenticated(:final uid) => ... };`.",
    },
    {
      id: "q-s2-5",
      track: "stage-2-oop-null",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "What do Records `(double, double)` solve in Dart 3?",
      code: `(double lat, double lng) getCoords() => (37.77, -122.41);\nfinal (lat, lng) = getCoords();`,
      options: [
        "Returning multiple typed values from a function without creating a one-off wrapper class.",
        "Storing data in SQLite databases automatically.",
        "Replacing all `List`s in Flutter with fixed-size arrays.",
        "Running functions on a background thread.",
      ],
      answer: 0,
      meaning:
        "Records are anonymous, immutable, value-typed aggregates. Two records with the same shape and field values are equal (`==`) automatically—making them great for multi-value returns and composite keys.",
      proTip:
        "Records have structural equality built in, so `(1, 'a') == (1, 'a')` is `true` without overriding `==` or `hashCode`!",
    },
    {
      id: "q-s2-6",
      track: "stage-2-oop-null",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "In Dart OOP, what is the difference between `extends`, `implements`, and `with` (`mixin`)?",
      code: `class Duck extends Bird with Swimmer implements Flyer { ... }`,
      options: [
        "`extends` inherits implementation (single parent); `implements` forces overriding every method (interface); `with` mixes in reusable behavior.",
        "A class can `extends` multiple classes at once.",
        "`implements` copies all method bodies automatically.",
        "`mixin` cannot have methods.",
      ],
      answer: 0,
      meaning:
        "Dart has single inheritance (`extends`), multiple interfaces (`implements`), and reusable code-sharing (`with` + `mixin`—like `SingleTickerProviderStateMixin` for Flutter animations!).",
      proTip:
        "Use `factory` constructors when you want to return a cached instance, a subtype, or parse JSON (`factory User.fromJson(...)`).",
    },

    // --- STAGE 3: FIRST FLUTTER UI ---
    {
      id: "q-s3-1",
      track: "stage-3-first-ui",
      difficulty: "Foundations",
      type: "Concept",
      prompt: "What is the role of `MaterialApp` vs `Scaffold` in a basic Flutter app?",
      code: `MaterialApp(\n  home: Scaffold(\n    appBar: AppBar(title: Text('Home')),\n    body: Center(child: Text('Hello!')),\n  ),\n)`,
      options: [
        "`MaterialApp` configures app-wide routing, theme, and localization; `Scaffold` provides a single screen's visual skeleton (AppBar, body, FAB).",
        "`Scaffold` wraps the entire app; `MaterialApp` is used inside each button.",
        "They are identical; you only need one of them.",
        "`MaterialApp` is only for Android; `Scaffold` is only for iOS.",
      ],
      answer: 0,
      meaning:
        "Think of `MaterialApp` as the whole app shell (navigation stack, `ThemeData`, media queries) and `Scaffold` as one page's layout frame (`appBar`, `body`, `floatingActionButton`, `bottomNavigationBar`).",
      proTip:
        "Put ONE `MaterialApp` at the root of your app, and a `Scaffold` at the root of each full-screen route.",
    },
    {
      id: "q-s3-2",
      track: "stage-3-first-ui",
      difficulty: "Foundations",
      type: "Concept",
      prompt: "When should you choose `StatelessWidget` vs `StatefulWidget`?",
      code: `class Counter extends StatefulWidget { ... }\nclass Greeting extends StatelessWidget { ... }`,
      options: [
        "Use `StatelessWidget` when UI depends only on constructor inputs; use `StatefulWidget` when the widget owns mutable state that changes over time.",
        "Use `StatefulWidget` for every widget just in case.",
        "Use `StatelessWidget` only for text; `StatefulWidget` for images.",
        "`StatelessWidget` cannot read `Theme.of(context)`.",
      ],
      answer: 0,
      meaning:
        "Start with `StatelessWidget` by default! It's simpler and has no `State` object. Upgrade to `StatefulWidget` when the widget itself needs to hold changing local state (like a toggle, counter, or `TextEditingController`) and trigger `setState()`.",
      proTip:
        "Note: A `StatelessWidget` CAN still rebuild when its parent passes new props or when an `InheritedWidget` like `Theme` changes!",
    },
    {
      id: "q-s3-3",
      track: "stage-3-first-ui",
      difficulty: "Foundations",
      type: "Concept",
      prompt: "Why use `ListView.builder` instead of `ListView(children: [...])` for a list of 1,000 items?",
      code: `ListView.builder(\n  itemCount: 1000,\n  itemBuilder: (context, index) => ListTile(title: Text('Item \$index')),\n)`,
      options: [
        "`ListView.builder` lazily creates only the visible items on screen (+ small buffer), keeping memory and frame times fast.",
        "`ListView(children: ...)` only supports 10 items maximum.",
        "`ListView.builder` automatically sorts the list alphabetically.",
        "There is no performance difference.",
      ],
      answer: 0,
      meaning:
        "`ListView(children: ...)` instantiates all 1,000 widgets up front! `ListView.builder` calls `itemBuilder` on demand as the user scrolls, recycling off-screen elements for smooth 60/120fps scrolling.",
      proTip:
        "Use `ListView(children: ...)` only for short, fixed lists (like a 5-row settings screen); use `.builder` for any dynamic or long list.",
    },
    {
      id: "q-s3-4",
      track: "stage-3-first-ui",
      difficulty: "Foundations",
      type: "Concept",
      prompt: "What performance benefit does `const` on a Widget constructor actually give you?",
      code: `const Padding(\n  padding: EdgeInsets.all(8),\n  child: Icon(Icons.star),\n)`,
      options: [
        "Flutter sees `identical(oldWidget, newWidget)` is `true` and short-circuits, skipping rebuilding that entire subtree.",
        "It compiles the widget into native Swift/Kotlin code.",
        "It prevents the widget from ever receiving user taps.",
        "It moves the widget onto a background Isolate.",
      ],
      answer: 0,
      meaning:
        "Dart canonicalizes `const` objects—meaning two `const Icon(Icons.star)` expressions point to the exact same object in memory. During `Element.update()`, Flutter checks `if (widget == newWidget) return;`, instantly skipping diffing that subtree!",
      proTip:
        "Use `const` on leaf widgets and static wrappers, especially inside animations or frequently rebuilding parents.",
    },
    {
      id: "q-s3-5",
      track: "stage-3-first-ui",
      difficulty: "Very Easy",
      type: "Concept",
      prompt: "When does a Flutter widget take `child:` (singular) vs `children:` (plural `List<Widget>`)?",
      code: `Center(\n  child: Column(\n    children: [Text('A'), Text('B')],\n  ),\n)`,
      options: [
        "Single-child widgets (`Center`, `Padding`, `Container`, `Expanded`) wrap ONE `child:`; multi-child layouts (`Row`, `Column`, `Stack`, `ListView`) arrange a `List` of `children:`.",
        "`child:` is only for `Text`; `children:` is only for `Button`.",
        "They are interchangeable on every widget.",
        "`children:` only accepts `StatelessWidget`s.",
      ],
      answer: 0,
      meaning:
        "Widgets like `Center`, `Padding`, and `SizedBox` only modify or position **one** widget (`child:`). Layout widgets like `Row`, `Column`, `Stack`, and `Wrap` lay out **multiple** widgets (`children: [...]`).",
      proTip:
        "Under the hood, single-child widgets use `SingleChildRenderObjectWidget`, while multi-child widgets use `MultiChildRenderObjectWidget`!",
    },

    // --- STAGE 4: LAYOUT & CONSTRAINTS ---
    {
      id: "q-s4-1",
      track: "stage-4-layout",
      difficulty: "Foundations",
      type: "Concept",
      prompt: "What is Flutter's golden rule of layout?",
      code: `// Every RenderBox layout follows this 3-step protocol`,
      options: [
        "Constraints go down. Sizes go up. Parent sets position.",
        "Sizes go down. Constraints go up. Child sets position.",
        "Positions go down. Colors go up. Root sets size.",
        "Widgets always take the exact size of the screen.",
      ],
      answer: 0,
      meaning:
        "1) **Constraints go down**: Parent passes `BoxConstraints` (`min/max Width & Height`) to child. 2) **Sizes go up**: Child chooses a size within those constraints and reports it up. 3) **Parent sets position**: Parent places the child at `(x, y)`.",
      proTip:
        "A widget CANNOT know its own screen position or force a size outside its parent's constraints!",
    },
    {
      id: "q-s4-2",
      track: "stage-4-layout",
      difficulty: "Foundations",
      type: "Bug Hunt",
      prompt: "Why does `Container(width: 100, height: 100, color: Colors.red)` fill the ENTIRE screen when placed directly in `Scaffold.body` or `runApp()`?",
      code: `runApp(\n  Container(width: 100, height: 100, color: Colors.red),\n);`,
      options: [
        "The root passes **tight constraints** (`min == max == screenSize`), forcing the child to be full-screen regardless of `width: 100`.",
        "`Container` ignores `width` and `height` whenever `color` is set.",
        "You must use `const Container` for `width` to work.",
        "Red containers always expand in Flutter.",
      ],
      answer: 0,
      meaning:
        "Tight constraints mean `minWidth == maxWidth` and `minHeight == maxHeight`—the child has zero choice! Wrapping it in `Center` passes **loose constraints** (`0 <= width <= screenWidth`), allowing `Container` to actually be `100x100`.",
      proTip:
        "Whenever `width`/`height` seems ignored, check if the parent is passing tight constraints (use `Center`, `Align`, or `UnconstrainedBox`).",
    },
    {
      id: "q-s4-3",
      track: "stage-4-layout",
      difficulty: "Foundations",
      type: "Bug Hunt",
      prompt: "This code crashes with `Vertical viewport was given unbounded height`. Why, and how do you fix it?",
      code: `Column(\n  children: [\n    Text('Header'),\n    ListView.builder(itemCount: 50, itemBuilder: ...),\n  ],\n)`,
      options: [
        "`Column` gives children unbounded height, and `ListView` wants to be as tall as possible; wrap `ListView` in `Expanded`.",
        "`ListView.builder` cannot be used inside `Column` at all; use `Row` instead.",
        "Set `itemCount: 10` so it fits on screen.",
        "Wrap `Text('Header')` in `Expanded`.",
      ],
      answer: 0,
      meaning:
        "`Column` measures non-flex children with infinite `maxHeight`. `ListView` is a scrollable viewport that needs a finite height! Wrapping `ListView` in `Expanded` gives it bounded constraints equal to the remaining space in the `Column`.",
      proTip:
        "Avoid `shrinkWrap: true` on long lists inside `Column`—it disables lazy building and lays out all items at once! Use `Expanded` or `CustomScrollView` + `SliverList`.",
    },
    {
      id: "q-s4-4",
      track: "stage-4-layout",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "What is the difference between `Expanded` and `Flexible` inside a `Row` or `Column`?",
      code: `Row(children: [\n  Expanded(child: Text('A')),\n  Flexible(child: Text('B')),\n])`,
      options: [
        "`Expanded` forces the child to fill all available flex space (`FlexFit.tight`); `Flexible` lets the child be smaller (`FlexFit.loose`).",
        "`Flexible` only works in `Column`; `Expanded` only works in `Row`.",
        "`Expanded` allows overflow; `Flexible` scrolls.",
        "They are identical aliases.",
      ],
      answer: 0,
      meaning:
        "`Expanded` is literally `Flexible(fit: FlexFit.tight)`. Tight means 'you MUST be this exact flex size.' Loose (`Flexible` default) means 'you can be up to this flex size, or smaller if you don't need it.'",
      proTip:
        "Use `Expanded` for equal/proportional splits or long `Text` that must wrap instead of overflowing a `Row`.",
    },
    {
      id: "q-s4-5",
      track: "stage-4-layout",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "When should you use `LayoutBuilder` vs `Wrap` for responsive Flutter layouts?",
      code: `LayoutBuilder(\n  builder: (context, constraints) => constraints.maxWidth > 600\n      ? const TabletGrid()\n      : const MobileList(),\n)`,
      options: [
        "`LayoutBuilder` adapts to parent `BoxConstraints` (e.g. mobile vs tablet); `Wrap` flows children onto the next line automatically.",
        "`Wrap` crashes if children exceed screen width.",
        "`LayoutBuilder` only works inside `SliverList`.",
        "They are identical.",
      ],
      answer: 0,
      meaning:
        "`LayoutBuilder` gives you the exact `BoxConstraints` passed by the parent so you can switch layouts cleanly. `Wrap` is a `Row`/`Column` that wraps overflowing chips or tags onto the next line.",
      proTip:
        "Use `MediaQuery.sizeOf(context)` instead of `MediaQuery.of(context).size` so your widget only rebuilds when size changes!",
    },

    // --- STAGE 5: ASYNC DART & APP STATE ---
    {
      id: "q-s5-1",
      track: "stage-5-async-state",
      difficulty: "Foundations",
      type: "Concept",
      prompt: "What is the key difference between a `Future<T>` and a `Stream<T>`?",
      code: `Future<User> fetchUser();\nStream<int> countdown();`,
      options: [
        "A `Future` resolves once with a single value (or error); a `Stream` emits zero, one, or many values over time.",
        "A `Stream` is always synchronous; a `Future` is always asynchronous.",
        "A `Future` can only fail; a `Stream` cannot emit errors.",
        "A `Stream` automatically runs in a separate Isolate.",
      ],
      answer: 0,
      meaning:
        "Think of `Future` as an async single-value promise (an HTTP response) and `Stream` as an async sequence of events over time (WebSocket messages, Firestore snapshots, scroll/text events).",
      proTip:
        "Single-subscription streams allow only one listener; use `.asBroadcastStream()` for multiple listeners.",
    },
    {
      id: "q-s5-2",
      track: "stage-5-async-state",
      difficulty: "Intermediate",
      type: "Bug Hunt",
      prompt: "Why is creating a `Future` directly inside `FutureBuilder`'s `build()` method a classic Flutter bug?",
      code: `@override\nWidget build(BuildContext context) {\n  return FutureBuilder(\n    future: fetchItems(), // ❌ Bug!\n    builder: (context, snap) => ...,\n  );\n}`,
      options: [
        "Every parent rebuild calls `fetchItems()` again, restarting the network request and causing infinite loading loops.",
        "`FutureBuilder` only accepts `Stream`s, not `Future`s.",
        "`build()` cannot return a `FutureBuilder`.",
        "It causes a compile-time error.",
      ],
      answer: 0,
      meaning:
        "`build()` can be called many times (animations, keyboard opening, parent `setState`). Calling `fetchItems()` inside `build()` fires a brand new `Future` every time! Store the `Future` in `initState()` (e.g. `_itemsFuture = fetchItems();`).",
      proTip:
        "Same rule applies to `StreamBuilder`: never create the `Stream` inline inside `build()`.",
    },
    {
      id: "q-s5-3",
      track: "stage-5-async-state",
      difficulty: "Foundations",
      type: "Concept",
      prompt: "What does 'Lifting State Up' mean in Flutter?",
      code: "// Parent owns selectedId and passes (id) => setState(() => selectedId = id) down",
      options: [
        "Moving shared state to the lowest common ancestor of widgets that need it, passing data down and callbacks up.",
        "Putting every variable in `main.dart` as a global variable.",
        "Always using `StatelessWidget` everywhere.",
        "Saving all UI state into SQLite on every tap.",
      ],
      answer: 0,
      meaning:
        "Flutter is declarative: `UI = f(state)`. When two sibling widgets need to stay in sync (e.g. a filter bar and a product list), their common parent owns the state, passes values down, and receives events via callbacks.",
      proTip:
        "Don't over-lift! Ephemeral UI state (like whether a single card is expanded or a `TextEditingController`) belongs locally in that widget.",
    },
    {
      id: "q-s5-4",
      track: "stage-5-async-state",
      difficulty: "Intermediate",
      type: "Bug Hunt",
      prompt: "What is dangerous about using `context` right after an `await`?",
      code: `Future<void> _save() async {\n  await api.saveProfile();\n  Navigator.of(context).pop(); // ⚠️\n}`,
      options: [
        "If the user navigates away before `await` finishes, `context` is unmounted; check `if (!context.mounted) return;` first.",
        "`Navigator.of(context)` cannot be called inside an `async` method at all.",
        "`await` automatically disposes the `State` object.",
        "`api.saveProfile()` runs after `Navigator.pop()`.",
      ],
      answer: 0,
      meaning:
        "During an `await`, the widget can be removed from the tree and disposed. Using `BuildContext` after an async gap without checking `context.mounted` can crash or trigger unintended navigation.",
      proTip:
        "Flutter's `use_build_context_synchronously` lint catches this! Always guard with `if (!mounted) return;`.",
    },
    {
      id: "q-s5-5",
      track: "stage-5-async-state",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "When is `ValueNotifier<T>` + `ValueListenableBuilder` better than calling `setState()` on a large page?",
      code: `final _counter = ValueNotifier<int>(0);\n\nValueListenableBuilder<int>(\n  valueListenable: _counter,\n  builder: (_, count, __) => Text('\$count'),\n)`,
      options: [
        "It scopes rebuilds to ONLY the `ValueListenableBuilder` subtree instead of rebuilding the entire page widget.",
        "`setState()` does not work with integers.",
        "`ValueNotifier` automatically syncs to Firebase.",
        "`ValueListenableBuilder` doesn't need `dispose()` on the notifier.",
      ],
      answer: 0,
      meaning:
        "Calling `setState()` marks the whole `State`'s `build()` dirty. `ValueListenableBuilder` lets you isolate high-frequency updates (like a timer, slider, or scroll progress) to just the tiny widget that displays it—zero extra packages required!",
      proTip:
        "Remember to call `_counter.dispose()` in your `State.dispose()` method to prevent listener leaks.",
    },

    // --- STAGE 6: UNDER THE HOOD & ARCHITECTURE ---
    {
      id: "q-s6-1",
      track: "stage-6-architecture",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "Why are Flutter `Widget`s immutable, and where does the mutable state actually live?",
      code: `class MyCard extends StatelessWidget {\n  final String title;\n  const MyCard({super.key, required this.title});\n}`,
      options: [
        "Widgets are cheap, throwaway blueprints; the `Element` tree (and `State` objects) persists across rebuilds.",
        "Widgets are stored on the GPU and cannot be changed.",
        "Widgets are mutable, `final` is just a style convention.",
        "`RenderObject`s are recreated on every single `setState()`.",
      ],
      answer: 0,
      meaning:
        "Understanding the **Three Trees** is the #1 Flutter superpower: **Widget** = lightweight config/blueprint; **Element** = the live instance in the tree that manages lifecycle & `BuildContext`; **RenderObject** = heavy layout/paint object updated in place when possible.",
      proTip:
        "When `build()` returns new Widgets, Flutter diffs them against existing Elements by `runtimeType` and `key`.",
    },
    {
      id: "q-s6-2",
      track: "stage-6-architecture",
      difficulty: "Intermediate",
      type: "Bug Hunt",
      prompt: "You reorder a list of stateful `TodoItem` widgets, and their checkboxes stay on the wrong rows! Why?",
      code: `Column(\n  children: todos.map((t) => TodoItem(todo: t)).toList(),\n)`,
      options: [
        "Without a `Key` (e.g., `ValueKey(t.id)`), Flutter matches Elements by type & position, keeping old `State` at index 0, 1, 2.",
        "`Column` caches its children permanently and never rebuilds.",
        "`TodoItem` must be a `StatelessWidget` to reorder.",
        "`map().toList()` freezes the list order.",
      ],
      answer: 0,
      meaning:
        "When children of the same `runtimeType` are added, removed, or reordered, Flutter's Element diffing matches them by index unless you provide a `Key` (`ValueKey`, `ObjectKey`, `UniqueKey`). With `ValueKey(t.id)`, Flutter moves the `Element` (and its `State`) to match the item!",
      proTip:
        "Put the `Key` on the **top-level widget** returned in the collection (e.g. `TodoItem(key: ValueKey(t.id), ...)`).",
    },
    {
      id: "q-s6-3",
      track: "stage-6-architecture",
      difficulty: "Architecture",
      type: "Output",
      prompt: "In what order do these print statements execute?",
      code: `print('1');\nFuture(() => print('2'));\nFuture.microtask(() => print('3'));\nprint('4');`,
      options: ["1, 4, 3, 2", "1, 2, 3, 4", "1, 3, 4, 2", "1, 4, 2, 3"],
      answer: 0,
      meaning:
        "Dart is single-threaded per Isolate. Synchronous code runs to completion first (`1`, `4`). Then the Event Loop drains the entire **Microtask Queue** (`3`) before picking the next item from the **Event Queue** (`2`).",
      proTip:
        "Never starve the Event Queue with recursive `scheduleMicrotask` calls—it will freeze UI frames!",
    },
    {
      id: "q-s6-4",
      track: "stage-6-architecture",
      difficulty: "Architecture",
      type: "Concept",
      prompt: "Why does `await someHeavyLoop()` inside an `async` function still freeze your Flutter UI?",
      code: `Future<int> countToBillion() async {\n  var sum = 0;\n  for (var i = 0; i < 1000000000; i++) sum += i;\n  return sum;\n}`,
      options: [
        "`async`/`await` runs on the same main UI Isolate; CPU-bound loops still block the 16ms frame budget.",
        "`async` functions always run on a background thread.",
        "Dart `for` loops cannot be used inside `async` functions.",
        "Flutter pauses rendering whenever any `Future` exists.",
      ],
      answer: 0,
      meaning:
        "`async`/`await` is for **concurrency** (waiting on I/O without blocking), NOT **parallelism**. Heavy CPU work (JSON parsing 5MB, image processing) on the main Isolate steals time from the UI thread. Offload CPU work with `await Isolate.run(() => ...)`.",
      proTip:
        "Rule of thumb: I/O bound (HTTP, disk) → `async/await`. CPU bound (>16ms compute) → `Isolate.run()`.",
    },
    {
      id: "q-s6-5",
      track: "stage-6-architecture",
      difficulty: "Architecture",
      type: "Concept",
      prompt: "How does `InheritedWidget` (and `Provider`/`Theme.of`) achieve O(1) lookups AND targeted rebuilds?",
      code: `// Inside Theme.of(context):\ncontext.dependOnInheritedWidgetOfExactType<Theme>()`,
      options: [
        "Each `Element` holds a hash map of ancestor `InheritedElement`s by Type, and registers the caller as a dependent to rebuild only when data changes.",
        "It scans every widget in the entire app from `runApp` down on every frame.",
        "It uses reflection (`dart:mirrors`) at runtime.",
        "It rebuilds `MaterialApp` every time any value changes.",
      ],
      answer: 0,
      meaning:
        "Every `Element` inherits an O(1) map of `{Type: InheritedElement}` from its parent, and `dependOnInheritedWidgetOfExactType` subscribes *only* that calling `Element` to rebuild when `updateShouldNotify` returns `true`.",
      proTip:
        "Use `context.read<T>()` inside `onPressed` callbacks so the button doesn't unnecessarily subscribe to rebuilds!",
    },
    {
      id: "q-s6-6",
      track: "stage-6-architecture",
      difficulty: "Very Advanced",
      type: "Concept",
      prompt: "When using `CustomPainter` for custom 2D graphics, why is `shouldRepaint(covariant oldDelegate)` critical for 120fps performance?",
      code: `class WavePainter extends CustomPainter {\n  final double phase;\n  WavePainter(this.phase);\n  @override\n  bool shouldRepaint(WavePainter old) => old.phase != phase;\n}`,
      options: [
        "Returning `false` when inputs haven't changed skips re-recording canvas commands, and pairing with `RepaintBoundary` isolates repaints.",
        "Returning `true` disables the GPU.",
        "`shouldRepaint` runs on a background Isolate.",
        "`CustomPainter` cannot animate without `setState` on `MaterialApp`.",
      ],
      answer: 0,
      meaning:
        "`CustomPainter` draws directly onto a `Canvas`. Implementing `shouldRepaint` accurately avoids redundant rasterization, and `RepaintBoundary` gives the canvas its own composited layer.",
      proTip:
        "Always check `oldDelegate.prop != prop` in `shouldRepaint` instead of blindly returning `true`.",
    },

    // --- STAGE 7: NAVIGATION & FORMS ---
    {
      id: "q-s7-1",
      track: "stage-7-nav-forms",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "Why does `Form` use a `GlobalKey<FormState>` when validating multiple `TextFormField`s?",
      code: `final _formKey = GlobalKey<FormState>();\nif (_formKey.currentState!.validate()) { _formKey.currentState!.save(); }`,
      options: [
        "It lets the parent access `FormState.validate()` to trigger every descendant `TextFormField`'s validator in one call.",
        "It encrypts all text fields automatically.",
        "It makes `TextFormField`s `const`.",
        "It persists form data to SQLite.",
      ],
      answer: 0,
      meaning:
        "`GlobalKey<FormState>` gives you a handle to the `Form`'s `State` object, so calling `.validate()` runs every child `TextFormField.validator` and displays inline error messages.",
      proTip:
        "Always dispose `TextEditingController`s in `State.dispose()` to avoid memory leaks.",
    },
    {
      id: "q-s7-2",
      track: "stage-7-nav-forms",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "Why do production Flutter apps prefer declarative routing (`go_router`) over imperative `Navigator.push` everywhere?",
      code: `GoRouter(routes: [GoRoute(path: '/items/:id', builder: ...)])`,
      options: [
        "Declarative URL-based routing handles deep links, web URLs, and auth redirects cleanly from one source of truth.",
        "`Navigator.push` does not work on iOS.",
        "`go_router` compiles routes into C++.",
        "`Navigator.push` cannot pass arguments.",
      ],
      answer: 0,
      meaning:
        "Imperative `push`/`pop` works for simple flows, but deep links (`/orders/42`), web browser back/forward, and auth guards become tangled. `go_router` maps URLs directly to screen trees.",
      proTip:
        "Use `context.go('/path')` to replace the stack declaratively, or `context.push('/path')` to stack a modal/detail page.",
    },

    // --- STAGE 8: TESTING & PRODUCTION ---
    {
      id: "q-s8-1",
      track: "stage-8-testing-prod",
      difficulty: "Architecture",
      type: "Concept",
      prompt: "In Flutter widget tests, what is the difference between `tester.pump()` and `tester.pumpAndSettle()`?",
      code: `await tester.tap(find.byIcon(Icons.add));\nawait tester.pump();`,
      options: [
        "`pump()` advances a single frame; `pumpAndSettle()` repeatedly pumps frames until all animations finish.",
        "`pumpAndSettle()` deletes all widgets.",
        "`pump()` only works on Android.",
        "They are identical.",
      ],
      answer: 0,
      meaning:
        "Widget tests control time! `pump()` renders one frame (great for testing a loading spinner). `pumpAndSettle()` waits for route transitions or animations to finish—but will time out on infinite animations like `CircularProgressIndicator`!",
      proTip:
        "If a screen has an infinite spinner, use `pump(const Duration(milliseconds: 100))` instead of `pumpAndSettle()`.",
    },
    {
      id: "q-s8-2",
      track: "stage-8-testing-prod",
      difficulty: "Architecture",
      type: "Concept",
      prompt: "How does Flutter communicate with native Swift/Kotlin APIs when no plugin exists?",
      code: `const channel = MethodChannel('com.app/battery');\nfinal level = await channel.invokeMethod<int>('getLevel');`,
      options: [
        "Via asynchronous message passing over a `MethodChannel` (or type-safe `Pigeon` codegen).",
        "By importing `.swift` files directly into Dart.",
        "Via `SharedPreferences`.",
        "Flutter cannot call native platform APIs.",
      ],
      answer: 0,
      meaning:
        "`MethodChannel` sends serialized messages asynchronously between Dart and the host platform (Kotlin/Swift/C++), keeping the UI thread non-blocking.",
      proTip:
        "For complex native APIs, use **Pigeon** to generate type-safe Dart/Kotlin/Swift channel bindings.",
    },

    // --- STAGE 9: CONNECTIVITY, APIS & SCREENS ---
    {
      id: "q-s9-1",
      track: "stage-9-api-screens",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "When making an HTTP GET request in Flutter, why should you parse `jsonDecode(res.body)` into a typed Dart class (`User.fromJson`) instead of using `Map<String, dynamic>` everywhere?",
      code: `final res = await http.get(Uri.parse('https://api.example.com/user'));\nif (res.statusCode == 200) {\n  return User.fromJson(jsonDecode(res.body) as Map<String, dynamic>);\n}`,
      options: [
        "Typed models give compile-time safety, IDE autocomplete, and catch missing/wrong JSON keys at the boundary.",
        "`Map<String, dynamic>` cannot be used inside `FutureBuilder`.",
        "`User.fromJson` automatically caches the response on disk.",
        "`http.get` only returns `User` objects.",
      ],
      answer: 0,
      meaning:
        "Keeping raw `Map<String, dynamic>` in your UI widgets leads to runtime `NoSuchMethodError` or typo bugs (`data['nmae']`). Parsing into a typed model at the API boundary keeps your widgets clean and safe.",
      proTip:
        "Always check `res.statusCode == 200` (or `200..299`) AND wrap network calls in `try { ... } on SocketException` / `TimeoutException`.",
    },
    {
      id: "q-s9-2",
      track: "stage-9-api-screens",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "How should a Flutter screen handle **Connectivity** (`connectivity_plus`) and offline states?",
      code: `StreamBuilder<List<ConnectivityResult>>(\n  stream: Connectivity().onConnectivityChanged,\n  builder: (context, snap) => ...,\n)`,
      options: [
        "Listen to `onConnectivityChanged` to show an offline banner or retry button, while still handling failed HTTP requests gracefully.",
        "Crash the app if Wi-Fi is off.",
        "Assume `ConnectivityResult.wifi` guarantees the server is reachable.",
        "Call `Connectivity().checkConnectivity()` inside `build()`.",
      ],
      answer: 0,
      meaning:
        "Being connected to Wi-Fi doesn't guarantee internet access! Use `onConnectivityChanged` for instant UI feedback (offline banner), and still handle `SocketException` / timeouts on actual API calls.",
      proTip:
        "Pair `RefreshIndicator` with your `ListView` so users can pull-to-refresh once they're back online.",
    },
    {
      id: "q-s9-3",
      track: "stage-9-api-screens",
      difficulty: "Foundations",
      type: "Concept",
      prompt: "When building a full **Screen** in Flutter, what do `SafeArea` and `ScaffoldMessenger.of(context).showSnackBar(...)` do?",
      code: `Scaffold(\n  body: SafeArea(\n    child: RefreshIndicator(onRefresh: _reload, child: ...),\n  ),\n)`,
      options: [
        "`SafeArea` pads content away from notches/status bars; `ScaffoldMessenger` shows toast-like SnackBars across the screen.",
        "`SafeArea` encrypts API requests.",
        "`ScaffoldMessenger` replaces `Navigator`.",
        "`SafeArea` is only for Android.",
      ],
      answer: 0,
      meaning:
        "Modern phones have notches, Dynamic Islands, and gesture bars. `SafeArea` automatically insets your screen body using `MediaQuery.paddingOf(context)`, while `ScaffoldMessenger` displays feedback banners/errors cleanly.",
      proTip:
        "Check `if (!context.mounted) return;` before calling `ScaffoldMessenger.of(context).showSnackBar(...)` after an `await`!",
    },
    {
      id: "q-s9-4",
      track: "stage-9-api-screens",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "When should you use implicit animations (`AnimatedContainer`, `AnimatedOpacity`) vs explicit (`AnimationController`)?",
      code: `AnimatedContainer(\n  duration: const Duration(milliseconds: 300),\n  width: _expanded ? 240 : 120,\n)`,
      options: [
        "Use implicit `Animated*` widgets for simple property transitions; use `AnimationController` for repeating, staggered, or gesture-driven animations.",
        "`AnimatedContainer` requires `TickerProviderStateMixin`.",
        "`AnimationController` cannot be disposed.",
        "Implicit animations don't work on iOS.",
      ],
      answer: 0,
      meaning:
        "Implicit animations (`AnimatedContainer`, `TweenAnimationBuilder`) automatically animate whenever a target value changes—zero boilerplate! Reach for `AnimationController` when you need `repeat()`, `reverse()`, or custom curves.",
      proTip:
        "Always dispose `AnimationController` in `State.dispose()` before `super.dispose()`.",
    },
    {
      id: "q-s9-5",
      track: "stage-9-api-screens",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "In Flutter, when should you use `SharedPreferences` vs a local database (`sqflite` / `drift`)?",
      code: `final prefs = await SharedPreferences.getInstance();\nawait prefs.setBool('darkMode', true);`,
      options: [
        "`SharedPreferences` is for small key-value settings (theme, onboarding flag); `sqflite`/`drift` is for structured, queryable, or large datasets.",
        "`SharedPreferences` is encrypted by default for passwords.",
        "`sqflite` cannot store integers.",
        "They are identical.",
      ],
      answer: 0,
      meaning:
        "`SharedPreferences` loads a small XML/plist map into memory—great for user preferences, terrible for 10,000 rows. Use `flutter_secure_storage` for tokens/secrets and `sqflite`/`drift` for relational data.",
      proTip:
        "Never store auth tokens in plain `SharedPreferences`; use `flutter_secure_storage` (Keychain/Keystore).",
    },
    {
      id: "q-s9-6",
      track: "stage-9-api-screens",
      difficulty: "Architecture",
      type: "Concept",
      prompt: "Why do scalable Flutter apps use **Feature-First Modularisation** (`features/auth/`, `features/orders/`) + the **Repository Pattern**?",
      code: `lib/\n  features/orders/\n    data/orders_repository.dart\n    presentation/orders_screen.dart`,
      options: [
        "It decouples UI widgets from backend details (REST, Firebase, Supabase), making features easy to test, swap, and scale.",
        "Flutter refuses to compile unless folders are named `features/`.",
        "It automatically generates REST endpoints.",
        "It eliminates the need for `pubspec.yaml`.",
      ],
      answer: 0,
      meaning:
        "When your `OrdersScreen` talks to an `OrdersRepository` interface instead of raw `http.get` or `FirebaseFirestore.instance`, you can swap backends or mock data in tests without touching a single widget.",
      proTip:
        "Use `Dio` interceptors (or an `http.BaseClient`) to attach auth `Bearer` tokens and refresh expired JWTs in one central place.",
    },
    {
      id: "q-s9-7",
      track: "stage-9-api-screens",
      difficulty: "Intermediate",
      type: "Concept",
      prompt: "How do `Hero` animations and `AnimatedBuilder` + `Tween` make Flutter UIs feel fluid?",
      code: `Hero(tag: 'avatar-1', child: CircleAvatar(...))`,
      options: [
        "`Hero` flies a shared widget smoothly between two routes; `AnimatedBuilder` rebuilds only the animated subtree at 60/120fps.",
        "`Hero` only works on Android.",
        "`AnimatedBuilder` requires `GlobalKey`.",
        "Both block the main Isolate.",
      ],
      answer: 0,
      meaning:
        "Matching `Hero(tag: ...)` across two screens automatically interpolates position & size during navigation. For custom animations, `AnimatedBuilder` passes a static `child` so non-animated widgets aren't rebuilt every frame.",
      proTip:
        "Always pass the unchanging subtree to `AnimatedBuilder`'s `child:` parameter for maximum 120fps efficiency.",
    },
  ],

  diagrams: [
    // Foundation Diagrams (Stages 2 & 3)
    {
      id: "diag-null-safety",
      title: "Stage 2: Null-Safety Operators",
      track: "stage-2-oop-null",
      subtitle: "Match each Dart null-safety operator to its exact job.",
      layout: "lifecycle",
      explanation:
        "Sound Null Safety makes `null` explicit. Use `?` to allow null, `?.` to safely call a member, `??` to provide a fallback value, `??=` to assign only if null, and `!` only when you are 100% certain a value is non-null.",
      slots: [
        { id: "ns-1", label: "Allow Null Type", answer: "String?", hint: "Type can hold a String or null" },
        { id: "ns-2", label: "Safe Member Call", answer: "user?.name", hint: "Returns null instead of crashing if user is null" },
        { id: "ns-3", label: "Fallback Value", answer: "name ?? 'Guest'", hint: "Uses right side if left side is null" },
        { id: "ns-4", label: "Assign If Null", answer: "cache ??= load()", hint: "Only calls load() when cache is null" },
        { id: "ns-5", label: "Null Assertion", answer: "value!", hint: "Throws at runtime if you're wrong!" },
      ],
      distractors: ["const", "late static"],
    },
    {
      id: "diag-first-app",
      title: "Stage 3: Anatomy of a Flutter App",
      track: "stage-3-first-ui",
      subtitle: "Trace the widget hierarchy from `main()` down to your screen content.",
      layout: "lifecycle",
      explanation:
        "`main()` calls `runApp()` with your root `MaterialApp` (routing + theme). Each screen is a `Scaffold` providing the `AppBar` and `body`, which composes layout widgets like `Center`, `Column`, and `Text`.",
      slots: [
        { id: "fa-1", label: "Entry Point", answer: "main()", hint: "Dart starts execution here" },
        { id: "fa-2", label: "Attach Root Widget", answer: "runApp()", hint: "Inflates the root widget onto the screen" },
        { id: "fa-3", label: "App Shell & Theme", answer: "MaterialApp", hint: "Holds Navigator & ThemeData" },
        { id: "fa-4", label: "Screen Skeleton", answer: "Scaffold", hint: "Provides AppBar, body, and FAB" },
        { id: "fa-5", label: "Screen Content", answer: "body: Center(...)", hint: "Your page's widget subtree" },
      ],
      distractors: ["RenderObject", "Isolate.run()"],
    },
    // Intermediate & Architecture Diagrams (Stages 4–6)
    {
      id: "diag-layout-protocol",
      title: "Stage 4: Golden Layout Protocol",
      track: "stage-4-layout",
      subtitle: "Fill in the 3-step conversation between every Parent and Child RenderBox.",
      layout: "layout-protocol",
      explanation:
        "Layout in Flutter is a single-pass O(N) tree traversal. Parents pass `BoxConstraints` (`min/max W & H`) down to children, children pick a valid `Size` and pass it up, and finally the parent positions the child at an `(x, y)` offset.",
      slots: [
        { id: "lp-1", label: "Step 1 (Parent → Child)", answer: "Constraints go down", hint: "minWidth, maxWidth, minHeight, maxHeight" },
        { id: "lp-2", label: "Step 2 (Child → Parent)", answer: "Sizes go up", hint: "Child picks width & height within limits" },
        { id: "lp-3", label: "Step 3 (Parent decides)", answer: "Parent sets position", hint: "Child cannot choose its own (x, y)" },
        { id: "lp-4", label: "When min == max", answer: "Tight Constraints", hint: "Forces child to one exact size" },
        { id: "lp-5", label: "When min == 0", answer: "Loose Constraints", hint: "Child can be as small as 0 up to max" },
      ],
      distractors: ["Child sets position", "Pixels go up"],
    },
    {
      id: "diag-lifecycle",
      title: "Stage 5: StatefulWidget Lifecycle",
      track: "stage-5-async-state",
      subtitle: "Place each lifecycle method in the exact order Flutter invokes it.",
      layout: "lifecycle",
      explanation:
        "`createState()` runs first, then `initState()` (once!), then `didChangeDependencies()`, then `build()`. On parent rebuilds with new props, `didUpdateWidget()` runs before `build()`. Finally `dispose()` cleans up controllers/streams.",
      slots: [
        { id: "lc-1", label: "1. Instantiation", answer: "createState()", hint: "Creates the mutable State object" },
        { id: "lc-2", label: "2. One-time Setup", answer: "initState()", hint: "Initialize controllers; no InheritedWidget yet" },
        { id: "lc-3", label: "3. Dependencies Ready", answer: "didChangeDependencies()", hint: "Safe to access Theme.of(context) here" },
        { id: "lc-4", label: "4. Render UI", answer: "build()", hint: "Returns the Widget subtree" },
        { id: "lc-5", label: "5. Parent Prop Change", answer: "didUpdateWidget()", hint: "Compare widget vs oldWidget" },
        { id: "lc-6", label: "6. Cleanup", answer: "dispose()", hint: "Cancel timers, streams, controllers" },
      ],
      distractors: ["main()", "runApp()"],
    },
    {
      id: "diag-three-trees",
      title: "Stage 6: The Three Trees",
      track: "stage-6-architecture",
      subtitle: "How Flutter separates immutable blueprints, lifecycle glue, and GPU layout/painting.",
      layout: "three-trees",
      explanation:
        "Your `build()` method only creates lightweight, immutable **Widgets**. Flutter's framework creates a persistent **Element** for each widget (which IS the `BuildContext` and holds `State`), and each renderable element creates a **RenderObject** that handles constraints, layout, painting, and hit-testing.",
      slots: [
        { id: "slot-1", label: "Column 1 Header", answer: "Widget Tree", hint: "Immutable configuration created by `build()`" },
        { id: "slot-2", label: "Column 1 Role", answer: "Immutable Blueprint", hint: "Cheap, throwaway description" },
        { id: "slot-3", label: "Column 2 Header", answer: "Element Tree", hint: "The live glue that implements BuildContext" },
        { id: "slot-4", label: "Column 2 Role", answer: "Holds State & BuildContext", hint: "Persists across rebuilds & diffs Widgets" },
        { id: "slot-5", label: "Column 3 Header", answer: "RenderObject Tree", hint: "Handles physical screen geometry" },
        { id: "slot-6", label: "Column 3 Role", answer: "Layout, Paint & Hit-Test", hint: "Computes sizes, positions, and pixels" },
      ],
      distractors: ["Isolate Heap", "Garbage Collector"],
    },
    {
      id: "diag-event-loop",
      title: "Stage 6: Isolate & Event Loop",
      track: "stage-6-architecture",
      subtitle: "Trace how synchronous code, microtasks, and events execute inside a single Isolate.",
      layout: "event-loop",
      explanation:
        "An Isolate has its own private memory heap and a single thread running an Event Loop. Synchronous `main()` code runs first. Before every single event from the Event Queue (I/O, taps, timers), the Event Loop completely drains the Microtask Queue.",
      slots: [
        { id: "el-1", label: "Isolated Memory", answer: "Private Heap", hint: "No shared mutable state between Isolates" },
        { id: "el-2", label: "Runs Immediately", answer: "Synchronous Code", hint: "Executes to completion before any queue" },
        { id: "el-3", label: "Priority Queue", answer: "Microtask Queue", hint: "Drained completely before next event" },
        { id: "el-4", label: "Standard Async Queue", answer: "Event Queue", hint: "HTTP, timers, user taps, Future()" },
        { id: "el-5", label: "Heavy CPU Offload", answer: "Isolate.run()", hint: "Spawns worker isolate & passes message back" },
      ],
      distractors: ["Shared Thread Mutex", "GPU Rasterizer"],
    },
    {
      id: "diag-inherited",
      title: "Stage 6: InheritedWidget Lookup",
      track: "stage-6-architecture",
      subtitle: "How `Theme.of(context)` finds data in O(1) and triggers targeted rebuilds.",
      layout: "inherited",
      explanation:
        "Calling `Theme.of(context)` invokes `dependOnInheritedWidgetOfExactType<Theme>()`. Because every `Element` caches a map of ancestor `InheritedElement`s by Type, lookup is O(1)—and the calling widget is registered so ONLY it rebuilds when `updateShouldNotify` is true.",
      slots: [
        { id: "iw-1", label: "Ancestor Provider", answer: "InheritedWidget", hint: "Holds shared config like Theme or MediaQuery" },
        { id: "iw-2", label: "Lookup Method", answer: "dependOnInheritedWidgetOfExactType", hint: "O(1) lookup + subscribes to updates" },
        { id: "iw-3", label: "Change Gatekeeper", answer: "updateShouldNotify()", hint: "Decides if dependents must rebuild" },
        { id: "iw-4", label: "Read Without Rebuild", answer: "context.read() / getElement", hint: "Used inside onPressed callbacks" },
      ],
      distractors: ["setState() on MaterialApp", "GlobalKey.currentState"],
    },
  ],

  games: {
    sprintBank: [
      {
        statement: "`var x = 'hi'; x = 5;` fails to compile because `var` locks the inferred static type (`String`).",
        isTrue: true,
        why: "Dart is statically typed. `var` infers `String` once; only `dynamic` allows changing types.",
      },
      {
        statement: "`const` widgets in Flutter allow the framework to skip rebuilding that subtree when identical.",
        isTrue: true,
        why: "Dart canonicalizes `const` instances, so `oldWidget == newWidget` is `true` in O(1).",
      },
      {
        statement: "Marking a function `async` automatically runs its body on a background CPU thread.",
        isTrue: false,
        why: "`async` runs on the same Isolate; use `Isolate.run()` for background CPU work.",
      },
      {
        statement: "`final items = [1, 2]; items.add(3);` throws a compile-time error in Dart.",
        isTrue: false,
        why: "`final` locks the variable reference, not the list's mutability. Use `const` for immutable lists.",
      },
      {
        statement: "In Flutter layout, a child widget chooses its own `(x, y)` position on screen.",
        isTrue: false,
        why: "Constraints go down, sizes go up, and the **Parent** sets the child's position.",
      },
      {
        statement: "`Future.microtask(...)` executes before `Future(...)` scheduled in the same synchronous turn.",
        isTrue: true,
        why: "The Microtask Queue is drained completely before the next Event Queue item.",
      },
      {
        statement: "`BuildContext` is actually the widget's `Element` in the element tree.",
        isTrue: true,
        why: "`Element` implements `BuildContext`—it's the widget's handle to its tree position.",
      },
      {
        statement: "Putting a `ListView` directly inside a `Column` without `Expanded` or height works fine.",
        isTrue: false,
        why: "`Column` gives unbounded height, causing `Vertical viewport was given unbounded height`.",
      },
      {
        statement: "`sealed class` enables exhaustive `switch` checking in Dart 3 without needing a `default` case.",
        isTrue: true,
        why: "All subtypes of a `sealed` class must live in the same library, so the compiler knows them all.",
      },
      {
        statement: "You should always create your `Future` directly inside `FutureBuilder`'s `future:` parameter in `build()`.",
        isTrue: false,
        why: "That restarts the async call on every rebuild! Cache the `Future` in `initState()` or a controller.",
      },
      {
        statement: "`Expanded` is shorthand for `Flexible(fit: FlexFit.tight)`.",
        isTrue: true,
        why: "`Expanded` forces the child to fill its allocated flex space; `Flexible` defaults to `loose`.",
      },
      {
        statement: "`ValueListenableBuilder` lets you rebuild only a small leaf widget instead of a whole `StatefulWidget`.",
        isTrue: true,
        why: "It scopes rebuilds to its `builder` callback whenever the `ValueNotifier` changes.",
      },
    ],

    treePuzzles: [
      {
        id: "tp-1",
        title: "Scrollable Feed with Sticky Header",
        goal: "Build a screen with a fixed top header (`Text`) and a scrollable list of 100 items below it without an unbounded-height crash.",
        slots: [
          { id: "t1", label: "Root Layout", answer: "Column", indent: 0 },
          { id: "t2", label: "Top Child", answer: "Padding", indent: 1 },
          { id: "t3", label: "Scroll Wrapper", answer: "Expanded", indent: 1 },
          { id: "t4", label: "Lazy List", answer: "ListView.builder", indent: 2 },
        ],
        choices: ["Column", "Padding", "Expanded", "ListView.builder", "Row", "SingleChildScrollView"],
        explanation:
          "`Column` stacks the header and list vertically. `Expanded` gives `ListView.builder` bounded height so it can scroll lazily!",
      },
      {
        id: "tp-2",
        title: "Avatar with Notification Badge",
        goal: "Layer a circular avatar image with a small red badge pinned to its top-right corner.",
        slots: [
          { id: "t1", label: "Layer Container", answer: "Stack", indent: 0 },
          { id: "t2", label: "Base Layer", answer: "CircleAvatar", indent: 1 },
          { id: "t3", label: "Corner Pinning", answer: "Positioned", indent: 1 },
          { id: "t4", label: "Badge Visual", answer: "Container", indent: 2 },
        ],
        choices: ["Stack", "CircleAvatar", "Positioned", "Container", "Column", "Expanded"],
        explanation:
          "`Stack` overlays children on the Z-axis. `Positioned(top: 0, right: 0)` pins the badge relative to the `Stack` bounds.",
      },
      {
        id: "tp-3",
        title: "Responsive Profile Row (No Overflow!)",
        goal: "Show an icon on the left, a long username that wraps instead of overflowing, and a trailing chevron icon.",
        slots: [
          { id: "t1", label: "Horizontal Container", answer: "Row", indent: 0 },
          { id: "t2", label: "Leading", answer: "Icon", indent: 1 },
          { id: "t3", label: "Prevent Text Overflow", answer: "Expanded", indent: 1 },
          { id: "t4", label: "Wrapping Label", answer: "Text", indent: 2 },
        ],
        choices: ["Row", "Icon", "Expanded", "Text", "Stack", "SizedBox"],
        explanation:
          "Inside a `Row`, a bare `Text` gets unbounded width and overflows! Wrapping `Text` in `Expanded` constrains its width so it wraps or ellipses cleanly.",
      },
    ],

    matchSets: [
      {
        id: "ms-1",
        title: "Stage 1–2: Null Safety & Modifiers",
        pairs: [
          { term: "??=", meaning: "Assign only if currently null" },
          { term: "?.", meaning: "Call method only if receiver is non-null" },
          { term: "late final", meaning: "Non-null, assigned once before first read" },
          { term: "const", meaning: "Compile-time deeply immutable & canonicalized" },
          { term: "sealed class", meaning: "Closed subtype hierarchy for exhaustive switch" },
          { term: "required", meaning: "Named parameter caller must provide" },
        ],
      },
      {
        id: "ms-2",
        title: "Stage 5–6: Async & Flutter Primitives",
        pairs: [
          { term: "Future<T>", meaning: "Single async value or error later" },
          { term: "Stream<T>", meaning: "Multiple async values over time" },
          { term: "Isolate.run", meaning: "Offload heavy CPU work to new heap" },
          { term: "ValueKey(id)", meaning: "Preserves Element/State when reordering lists" },
          { term: "BuildContext", meaning: "Widget's Element handle for upward tree lookup" },
          { term: "dispose()", meaning: "Clean up controllers & listeners permanently" },
        ],
      },
    ],

    crisisScenarios: [
      {
        id: "cc-1",
        title: "RenderFlex Overflowed by 142 pixels on the right",
        brokenCode: `Row(\n  children: [\n    Icon(Icons.article),\n    SizedBox(width: 8),\n    Text('Very long article title that refuses to wrap...'),\n    Icon(Icons.chevron_right),\n  ],\n)`,
        symptom: "Yellow & black hazard stripes on the right edge of the Row!",
        options: [
          {
            label: "Wrap `Text(...)` in `Expanded(child: Text(...))`",
            correct: true,
            feedback: "Fixed! `Expanded` bounds the `Text` width to the remaining Row space so it wraps cleanly.",
          },
          {
            label: "Add `width: double.infinity` to the `Row`",
            correct: false,
            feedback: "`Row` already takes available width; its `Text` child still had unbounded horizontal constraints.",
          },
          {
            label: "Wrap the `Row` in `Center`",
            correct: false,
            feedback: "`Center` doesn't constrain the `Text` inside the `Row`—it still overflows.",
          },
        ],
      },
      {
        id: "cc-2",
        title: "BoxConstraints forces an infinite height",
        brokenCode: `Column(\n  children: [\n    Text('Orders'),\n    ListView.builder(\n      itemCount: 30,\n      itemBuilder: (_, i) => ListTile(title: Text('Order \$i')),\n    ),\n  ],\n)`,
        symptom: "Blank screen + Red error: `Vertical viewport was given unbounded height`.",
        options: [
          {
            label: "Wrap `ListView.builder` in `Expanded`",
            correct: true,
            feedback: "Fixed! `Expanded` gives `ListView` a finite height equal to the remaining `Column` space.",
          },
          {
            label: "Wrap `Column` in `SingleChildScrollView`",
            correct: false,
            feedback: "That STILL gives `ListView` unbounded height unless you disable lazy scrolling!",
          },
          {
            label: "Change `ListView.builder` to `ListView`",
            correct: false,
            feedback: "Both `ListView` and `ListView.builder` are scrollable viewports that need bounded height.",
          },
        ],
      },
      {
        id: "cc-3",
        title: "My 80x80 Container turned full-screen!",
        brokenCode: `Scaffold(\n  body: Container(\n    width: 80,\n    height: 80,\n    color: Colors.teal,\n  ),\n)`,
        symptom: "The entire phone screen is solid teal instead of an 80x80 square.",
        options: [
          {
            label: "Wrap `Container` in `Center(child: Container(...))`",
            correct: true,
            feedback: "Fixed! `Scaffold.body` passes tight constraints to its child; `Center` relaxes them to loose constraints.",
          },
          {
            label: "Use `SizedBox(width: 80, height: 80)` instead",
            correct: false,
            feedback: "`SizedBox` also obeys tight parent constraints and would still be forced full-screen!",
          },
          {
            label: "Add `const` in front of `Container`",
            correct: false,
            feedback: "`const` affects object allocation/diffing, not `BoxConstraints`.",
          },
        ],
      },
    ],
  },

  atlas: [
    {
      title: "Stage 1: var vs final vs const",
      track: "stage-1-dart-basics",
      summary: "`var` infers a fixed type. `final` assigns once at runtime. `const` is deeply immutable at compile time.",
      snippet: "var n = 1; final now = DateTime.now(); const pad = 16.0;",
    },
    {
      title: "Stage 2: Sound Null Safety",
      track: "stage-2-oop-null",
      summary: "Local variables promote after `!= null`. Public mutable fields don't—copy to a local `final` first.",
      snippet: "final bio = this.bio;\nif (bio != null) print(bio.length);",
    },
    {
      title: "Stage 3: MaterialApp & Scaffold",
      track: "stage-3-first-ui",
      summary: "`MaterialApp` owns routing & theme. `Scaffold` owns a single screen's AppBar, body, and FAB.",
      snippet: "MaterialApp(home: Scaffold(appBar: ..., body: ...))",
    },
    {
      title: "Stage 4: Layout Golden Rule",
      track: "stage-4-layout",
      summary: "Constraints go down (`min/max W & H`). Sizes go up (`Size`). Parent sets position (`Offset`).",
      snippet: "Tight: min == max | Loose: min == 0",
    },
    {
      title: "Stage 5: Async vs Parallelism",
      track: "stage-5-async-state",
      summary: "`async/await` multiplexes I/O on one Isolate. `Isolate.run()` moves heavy CPU work to a separate memory heap.",
      snippet: "await http.get(...)  // I/O\nawait Isolate.run(parse)  // CPU",
    },
    {
      title: "Stage 6: The Three Trees",
      track: "stage-6-architecture",
      summary: "Widgets are immutable configs. Elements are the live tree (`BuildContext` + `State`). RenderObjects do layout & painting.",
      snippet: "Widget (cheap) → Element (lifecycle) → RenderObject (pixels)",
    },
  ],
};
