import { useState, useCallback } from 'react';
import { CodeBlock, ExplanationBox } from '@/components/CodeBlock';
import { RotateCw, Play, Lock, Unlock, Sparkles, Eye, EyeOff, RotateCcw as ResetIcon, CheckCircle2, XCircle, Lightbulb, Code, Zap, AlertTriangle, BookOpen, ArrowRight, List } from 'lucide-react';
import { Quiz } from '@/components/Activity';

export const Loops = () => {
  // Activity state for 5-click reveal
  const [userCode, setUserCode] = useState(`// Challenge: Find the first user older than 25
const users = [
  { name: 'Tom', age: 22 },
  { name: 'Sarah', age: 28 },
  { name: 'Mike', age: 19 },
  { name: 'Emma', age: 32 },
  { name: 'Bob', age: 24 },
  { name: 'Lisa', age: 26 }
];

// Use a for...of loop to find the first user older than 25.
// When found, log their name and use 'break' to stop searching.


`);
  const [showSolution, setShowSolution] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showUnlockAnimation, setShowUnlockAnimation] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleSecretClick = useCallback(() => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    if (newCount === 5) {
      setShowSolution(true);
      setShowUnlockAnimation(true);
      setTimeout(() => setShowUnlockAnimation(false), 2000);
    }
  }, [clickCount]);

  const checkSolution = () => {
    const code = userCode;
    const isValid = 
      code.includes('for') && 
      code.includes('break') &&
      code.includes('age > 25') &&
      code.includes('console.log');

    setResult({
      success: isValid,
      message: isValid 
        ? '🎉 Perfect! You successfully used a loop to search through an array and stopped early with break!' 
        : '❌ Not quite. Make sure to use a for...of loop, check if age > 25, and use break inside an if statement.'
    });
  };

  const resetActivity = () => {
    setUserCode(`// Challenge: Find the first user older than 25
const users = [
  { name: 'Tom', age: 22 },
  { name: 'Sarah', age: 28 },
  { name: 'Mike', age: 19 },
  { name: 'Emma', age: 32 },
  { name: 'Bob', age: 24 },
  { name: 'Lisa', age: 26 }
];

// Use a for...of loop to find the first user older than 25.
// When found, log their name and use 'break' to stop searching.


`);
    setResult(null);
    setShowSolution(false);
    setClickCount(0);
  };

  const unlockProgress = Math.min(clickCount / 5, 1);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
          <RotateCw className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Loops: while, for, and more</h1>
          <p className="text-slate-400">Repeating actions without repeating code</p>
        </div>
      </div>

      {/* Why Loops */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">1</div>
          <h2 className="text-xl font-bold text-white">Why Do We Need Loops?</h2>
        </div>
        
        <p className="text-slate-300 mb-4 leading-relaxed">
          Imagine you have a list of 1,000 user names and you need to print a greeting for each one. 
          Writing <code className="text-yellow-400">console.log</code> 1,000 times is impossible. 
          Loops are a way to repeat the same block of code multiple times based on a condition.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
            <h3 className="font-semibold text-red-400 mb-2 text-sm">❌ Without Loops</h3>
            <CodeBlock
              code={`console.log("Hello User 1");
console.log("Hello User 2");
console.log("Hello User 3");
// ... 997 more lines`}
              showLineNumbers={false}
            />
          </div>
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
            <h3 className="font-semibold text-green-400 mb-2 text-sm">✅ With Loops</h3>
            <CodeBlock
              code={`for (let i = 1; i <= 1000; i++) {
  console.log("Hello User " + i);
}`}
              showLineNumbers={false}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Real-World Use Cases */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">2</div>
          <h2 className="text-xl font-bold text-white">Real-World Use Cases</h2>
        </div>
        
        <p className="text-slate-300 mb-6">
          In the real world, loops are rarely used just to count numbers. Here are the actual problems loops are designed to solve:
        </p>

        <div className="space-y-6">
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-blue-400 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Summing Up Values
            </h3>
            <CodeBlock
              code={`const prices = [15, 25, 30, 5, 10];

let total = 0;
for (let i = 0; i < prices.length; i++) {
  total += prices[i];
}

console.log(total); // 85`}
              showLineNumbers={false}
              highlightLines={[4, 5, 6]}
            />
          </div>

          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-green-400 mb-3 flex items-center gap-2">
              <List className="w-4 h-4" />
              Iterating Arrays (Most Common)
            </h3>
            <CodeBlock
              code={`const fruits = ['Apple', 'Banana', 'Cherry', 'Date'];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]); 
}
// Apple, Banana, Cherry, Date`}
              showLineNumbers={false}
              highlightLines={[4, 5, 6]}
            />
          </div>

          <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-purple-400 mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Manipulating Strings
            </h3>
            <CodeBlock
              code={`let str = "Hello World";

// Reverse a string
let reversed = "";
for (let i = str.length - 1; i >= 0; i--) {
  reversed += str[i];
}

console.log(reversed); // "dlroW olleH"
              
// Notice we start at the last index and count backwards!`}
              showLineNumbers={false}
              highlightLines={[3, 4, 5, 6, 7, 10]}
            />
          </div>

          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-amber-400 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Searching & Filtering with break
            </h3>
            <CodeBlock
              code={`const users = ['Alice', 'Bob', 'Charlie', 'David', 'Eve'];

// Find a specific user and stop immediately (Great for performance!)
let target = 'Charlie';

for (let i = 0; i < users.length; i++) {
  if (users[i] === target) {
    console.log('Found ' + target + ' at index ' + i);
    break; // Stop searching!
  }
  // Loop ends here, skipping remaining elements
}`}
              showLineNumbers={false}
              highlightLines={[5, 6, 7, 8]}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* The for loop */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">3</div>
          <h2 className="text-xl font-bold text-white">The &quot;for&quot; Loop (The Classic)</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          The <code className="text-yellow-400">for</code> loop is the most widely used loop because it packs initialization, 
          condition, and step into a single, clean line. It gives you total control over the index.
        </p>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-6">
          <h3 className="font-semibold text-white mb-3">Execution Order (Memorize this!)</h3>
          <CodeBlock
            code={`for (let i = 0; i < 3; i++) {
  console.log(i);
}

// Step-by-step breakdown:
// 1. let i = 0;       (Runs ONCE at the very beginning)
// 2. i < 3;           (Check condition: true? Run body)
// 3. console.log(i);   (Execute loop body: prints 0)
// 4. i++             (Execute step: i becomes 1)
// --- Loop back to Step 2 ---
// 2. i < 3;           (Check: 1 < 3? true? Run body)
// 3. console.log(i);   (Prints 1)
// 4. i++             (i becomes 2)
// --- Loop back to Step 2 ---
// ... prints 2, then i becomes 3
// 2. i < 3;           (Check: 3 < 3? false! STOP!)`}
            highlightLines={[1, 2, 3, 4, 8, 9, 10, 11, 12]}
            explanations={{
              1: '1. Initialization: Runs exactly ONCE before anything else.',
              2: '2. Condition: Evaluated BEFORE every iteration. If false, loop ends.',
              3: '3. Body: The code that repeats.',
              4: '4. Step: Evaluated AFTER every iteration.',
              8: 'Notice the step happens AFTER the body, but BEFORE the next condition check'
            }}
          />
        </div>

        <CodeBlock
          filename="for-loop.js"
          code={`let fruits = ['Apple', 'Banana', 'Cherry'];

// Use array.length to determine when to stop
for (let i = 0; i < fruits.length; i++) {
  console.log(\`Index \${i}: \${fruits[i]}\`);
}
// Index 0: Apple
// Index 1: Banana
// Index 2: Cherry`}
          highlightLines={[4, 5, 6]}
        />

        <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
          <h4 className="font-semibold text-red-400 mb-2 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> Common Pitfall: Off-by-One Errors
          </h4>
          <p className="text-sm text-slate-400 mb-3">
            The most common mistake is using <code className="text-red-400">{'<= '}</code> instead of <code className="text-green-400">{'<'}</code>. 
            Remember: Arrays are zero-indexed! If an array has 3 items, their indexes are <code>0, 1, 2</code>. 
            Accessing index <code>3</code> returns <code>undefined</code>.
          </p>
          <CodeBlock
            code={`// ❌ WRONG: Will print "undefined" on the last loop
for (let i = 0; i <= fruits.length; i++) { ... }

// ✅ CORRECT: Stops exactly at the last valid index
for (let i = 0; i < fruits.length; i++) { ... }`}
            showLineNumbers={false}
          />
        </div>
      </section>

      <div className="section-divider" />

      {/* The while loop */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">4</div>
          <h2 className="text-xl font-bold text-white">The &quot;while&quot; Loop (The Unknown Length)</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          The <code className="text-yellow-400">while</code> loop only requires a condition. It&apos;s perfect when you don&apos;t know exactly 
          how many times you need to run the code— you just know you need to keep going until something changes.
        </p>

        <CodeBlock
          filename="while-loop.js"
          code={`// Real-world scenario: Keep rolling a dice until you get a 6
let roll = 0;
let attempts = 0;

while (roll !== 6) {
  roll = Math.floor(Math.random() * 6) + 1; // Random number 1-6
  attempts++;
  console.log("Rolled a " + roll);
}

console.log("It took " + attempts + " attempts to roll a 6!");`}
          highlightLines={[4, 5, 6, 7]}
          explanations={{
            4: 'Check condition FIRST. If roll is already 6, this never runs.',
            5: 'Generate a random number between 1 and 6.',
            6: 'Increase our counter inside the loop body.',
            7: 'Eventually, roll WILL be 6, and the loop will safely end.'
          }}
        />

        <ExplanationBox type="warning" title="Don't forget the step!">
          In a <code>for</code> loop, the <code>i++</code> is built-in. In a <code>while</code> loop, <strong>you</strong> are responsible 
          for changing the variable inside the body. If you forget <code>attempts++</code> or changing <code>roll</code>, it becomes an infinite loop!
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* do...while loop */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">5</div>
          <h2 className="text-xl font-bold text-white">The &quot;do…while&quot; Loop (Run At Least Once)</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          The <code className="text-yellow-400">do...while</code> loop checks the condition <strong className="text-white">after</strong> the loop body runs. 
          This guarantees the code inside will execute <strong className="text-white">at least once</strong>, even if the condition is false from the start.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">while (Might run 0 times)</h3>
            <CodeBlock
              code={`let i = 10;
while (i < 5) {
  console.log(i); // Never runs
  i++;
}`}
              showLineNumbers={false}
            />
          </div>
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-blue-400 mb-3">do...while (Runs AT LEAST 1 time)</h3>
            <CodeBlock
              code={`let i = 10;
do {
  console.log(i); // Runs once, prints 10!
  i++;
} while (i < 5); // 10 is not < 5, ends`}
              showLineNumbers={false}
              highlightLines={[2, 3]}
            />
          </div>
        </div>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-4">
          <h3 className="font-semibold text-white mb-3">Best Use Case: Validation</h3>
          <CodeBlock
            code={`let password = "";

do {
  // In a real app, this would be a prompt() or input field
  password = "bad_password"; // Simulating user input
  
  if (password.length < 8) {
    console.log("Password too short, try again!");
  }
} while (password.length < 8);

console.log("Password accepted!");`}
            showLineNumbers={false}
            highlightLines={[3, 4, 5, 6, 7, 9]}
          />
        </div>
      </section>

      <div className="section-divider" />

      {/* The for...of loop */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">6</div>
          <h2 className="text-xl font-bold text-white">The &quot;for...of&quot; Loop (The Modern Clean Way)</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Introduced in ES6, <code className="text-yellow-400">for...of</code> is the cleanest way to loop through arrays when you 
          <strong className="text-white"> don&apos;t need the index number</strong>. It gives you the actual items directly, making your code much easier to read.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">Classic for loop (Messy)</h3>
            <CodeBlock
              code={`const colors = ['Red', 'Green', 'Blue'];

for (let i = 0; i < colors.length; i++) {
  console.log(colors[i]); 
}`}
              showLineNumbers={false}
            />
          </div>
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-green-400 mb-3">for...of loop (Clean!)</h3>
            <CodeBlock
              code={`const colors = ['Red', 'Green', 'Blue'];

for (const color of colors) {
  console.log(color); 
}`}
              showLineNumbers={false}
              highlightLines={[4]}
            />
          </div>
        </div>

        <CodeBlock
          filename="for-of-loop.js"
          code={`// Perfect for objects inside arrays!
const users = [
  { name: 'Alice', role: 'Admin' },
  { name: 'Bob', role: 'User' },
  { name: 'Charlie', role: 'Moderator' }
];

for (const user of users) {
  // 'user' is automatically the object. No need for users[i]!
  console.log(user.name + " is a " + user.role);
}
// Alice is a Admin
// Bob is a User
// Charlie is a Moderator`}
          highlightLines={[8, 9, 10, 11]}
          explanations={{
            8: 'user directly becomes { name: "Alice", role: "Admin" } on the first loop',
            9: 'Access properties directly without brackets or indexes'
          }}
        />

        <ExplanationBox type="info" title="Can I get the index with for...of?">
          Yes, but it requires a slight trick using <code>.entries()</code>: 
          <code className="block mt-2 bg-slate-800 p-2 rounded text-sm">{'for (const [index, user] of users.entries()) { ... }'}</code>
          If you strictly need the index for math or complex logic, standard <code>for</code> is often better. 
          If you just need the items, use <code>for...of</code>.
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* break & continue */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">7</div>
          <h2 className="text-xl font-bold text-white">Loop Control: break &amp; continue</h2>
        </div>
        
        <div className="space-y-6">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4" /> break (The Emergency Exit)
            </h3>
            <p className="text-sm text-slate-400 mb-3">
              Immediately terminates the loop entirely. Code after <code>break</code> inside the loop does not run.
            </p>
            <CodeBlock
              filename="break.js"
              code={`let users = ['Alice', 'Bob', 'Charlie', 'David'];
let target = 'Charlie';

for (let i = 0; i < users.length; i++) {
  if (users[i] === target) {
    console.log('Found ' + target + ' at index ' + i);
    break; // Found it! Stop searching immediately
  }
}
// Output: Found Charlie at index 2`}
              highlightLines={[6, 7, 8]}
              explanations={{
                6: 'break forces the loop to stop immediately',
                7: 'Execution jumps to the line immediately following the loop',
                8: 'The rest of the array is skipped entirely (better performance!)'
              }}
            />
          </div>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-blue-400 mb-3 flex items-center gap-2">
              <RotateCw className="w-4 h-4" /> continue (Skip to Next)
            </h3>
            <p className="text-sm text-slate-400 mb-3">
              Skips the rest of the current iteration and jumps straight to the next one. The loop itself doesnt stop.
            </p>
            <CodeBlock
              filename="continue.js"
              code={`const scores = [85, 42, 99, 17, 56, 73];

// Skip failing grades (less than 50)
for (let i = 0; i < scores.length; i++) {
  if (scores[i] < 50) {
    continue; // Skip this iteration entirely
  }
  
  console.log(scores[i]); 
}
// Output: 85, 99, 73 (17 and 56 are skipped!)`}
              highlightLines={[4, 5, 9]}
              explanations={{
                4: 'continue skips console.log() for this iteration only',
                9: '17 and 56 are never reached in the output'
              }}
            />
          </div>
        </div>

        <ExplanationBox type="warning" title="Infinite Loops (The Red Screen of Death)">
          If your condition never becomes false, the browser will loop forever and eventually crash the page.
          <CodeBlock
            code={`// ❌ BAD: i never increases, i < 5 is always true!
for (let i = 0; i < 5; i--) { ... }

// ❌ BAD: No step provided
while (true) { ... }`}
            showLineNumbers={false}
          />
          Always ensure your loop has a clear way to reach its terminating condition!
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Nested Loops */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">8</div>
          <h2 className="text-xl font-bold text-white">Nested Loops</h2>
        </div>
        
        <p className="text-slate-300 mb-6">
          You can put a loop inside another loop. This is extremely common when working with multi-dimensional arrays (like a grid, matrix, or a list of lists).
        </p>

        <CodeBlock
          filename="nested-loops.js"
          code={`const grid = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

let sum = 0;

// Outer loop iterates over rows
for (let row = 0; row < grid.length; row++) {
  // Inner loop iterates over columns in that row
  for (let col = 0; col < grid[row].length; col++) {
    sum += grid[row][col];
  }
}

console.log(sum); // 45 (1+2+3 + 4+5+6 + 7+8+9)`}
          highlightLines={[6, 7, 8, 9, 10, 11]}
          explanations={{
            6: 'The outer loop iterates over each row (sub-array)',
            7: 'The inner loop iterates over each element inside that row',
            8: 'All values in the grid are added together'
          }}
        />

        <ExplanationBox type="warning" title="Performance Warning">
          Nested loops multiply their execution times. If an outer loop runs 100 times, and an inner loop runs 100 times, the code inside runs <strong>10,000 times</strong>. 
          Always be careful with deeply nested loops!
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* PRACTICE ACTIVITY with 5-Click Hidden Solution */}
      <div className="mt-8 p-6 bg-gradient-to-br from-slate-900/80 to-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Play className="w-5 h-5 text-violet-400" />
              Practice Activity: User Search Algorithm
            </h3>
            <p className="text-slate-400 text-sm mt-1">Use a loop to search through an array and stop early with break</p>
          </div>

          <div className="relative">
            <button
              onClick={handleSecretClick}
              className={`p-2 rounded-lg transition-all duration-300 relative overflow-hidden ${
                showSolution 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/50' 
                  : 'bg-slate-800 text-slate-500 hover:text-slate-300 border border-slate-700 hover:border-slate-600'
              }`}
              title={showSolution ? "Solution unlocked!" : `Click ${5 - clickCount} more times to unlock solution`}
            >
              {showSolution ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
              {!showSolution && (
                <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
                  <circle cx="50%" cy="50%" r="18" fill="none" stroke="currentColor" strokeWidth="2"
                    strokeDasharray={`${unlockProgress * 113} 113`}
                    className="text-violet-500/50 transition-all duration-300" />
                </svg>
              )}
            </button>
            {!showSolution && clickCount > 0 && (
              <div className="absolute right-0 top-full mt-2 px-2 py-1 bg-slate-800 text-xs text-slate-300 rounded border border-slate-700 whitespace-nowrap z-10">
                {clickCount}/5 clicks to unlock
              </div>
            )}
            {showUnlockAnimation && (
              <div className="absolute inset-0 pointer-events-none">
                <Sparkles className="w-5 h-5 text-yellow-400 absolute animate-ping" />
              </div>
            )}
          </div>
        </div>

        <div className="mb-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700/30">
          <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            Instructions:
          </h4>
          <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-400">
            <li>The initial array of users is already provided for you in the editor.</li>
            <li>Use a <code className="text-yellow-400">for...of</code> loop to iterate through the array.</li>
            <li>Inside the loop, use an <code className="text-yellow-400">if</code> statement to check if <code className="text-yellow-400">user.name === &quot;Charlie&quot;</code>.</li>
            <li>If it matches, log <code className="text-yellow-400">console.log(&quot;Found &quot; + user.name + &quot; at index &quot; + i)</code>, then use <code className="text-yellow-400">break;</code>.</li>
          </ol>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Code className="w-4 h-4 text-violet-400" />
              Your JavaScript Code:
            </label>
            <button onClick={resetActivity} className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1">
              <ResetIcon className="w-3 h-3" /> Reset
            </button>
          </div>
          <textarea
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            className="w-full h-64 p-4 bg-[#0d1117] text-slate-300 font-mono text-sm rounded-xl border border-slate-700 focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20 resize-none transition-all"
            spellCheck={false}
          />
        </div>

        <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-xs font-semibold text-amber-400 mb-2">💡 Hints:</p>
          <ul className="space-y-1">
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Use <code>for (let user of users)</code> to easily get both the value and the index.
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Put the <code>if</code> check <strong>inside</strong> the loop so you can <code>break</code> out of it.
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Use template literals for the log: <code>{'Found "Charlie" at index ${i}'}</code>
            </li>
          </ul>
        </div>

        <div className={`overflow-hidden transition-all duration-500 ease-in-out mb-4 ${showSolution ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-green-400 flex items-center gap-2">
                <Eye className="w-4 h-4" />
              </h4>
              <button onClick={() => setShowSolution(false)} className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1">
                <EyeOff className="w-3 h-3" /> Hide
              </button>
            </div>
            <pre className="p-3 bg-[#0d1117] rounded-lg overflow-x-auto">
              <code className="text-sm text-green-300 font-mono">{`// Challenge: Find the first user older than 25
const users = [
  { name: 'Alice', age: 22 },
  { name: 'Sarah', age: 28 },
  { name: 'Mike', age: 19 },
  { name: 'Emma', age: 32 },
  { name: 'Bob', age: 24 },
  { name: 'Lisa', age: 26 }
];

// Use a for...of loop to find the first user older than 25
for (let i = 0; i < users.length; i++) {
  if (users[i].age > 25) {
    console.log("Found " + users[i].name + " at index " + i);
    break;
  }
}`}
</code>
            </pre>
            <p className="text-xs text-slate-500 mt-2">⚠️ Try to understand the solution before copying it!</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={checkSolution}
            className="flex-1 py-2.5 px-4 bg-violet-600 hover:bg-violet-500 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-violet-600/20"
          >
            <CheckCircle2 className="w-4 h-4" />
            Check My Solution
          </button>
          {!showSolution && (
            <button
              onClick={handleSecretClick}
              className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-400 font-medium rounded-lg transition-all duration-200 flex items-center gap-2 border border-slate-700"
            >
              <Lock className="w-4 h-4" />
              <span className="text-xs">{clickCount === 0 ? 'Need Help?' : `${clickCount}/5`}</span>
            </button>
          )}
        </div>

        {result && (
          <div className={`mt-4 p-3 rounded-lg flex items-start gap-3 animate-in slide-in-from-top-2 ${
            result.success ? 'bg-green-500/10 border border-green-500/30' : 'bg-red-500/10 border border-red-500/30'
          }`}>
            {result.success ? <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />}
            <div>
              <p className={`text-sm font-medium ${result.success ? 'text-green-400' : 'text-red-400'}`}>{result.success ? 'Correct!' : 'Not Quite'}</p>
              <p className="text-xs text-slate-400 mt-0.5">{result.message}</p>
            </div>
          </div>
        )}

        {!showSolution && <p className="mt-3 text-xs text-center text-slate-600">💡 Stuck? Try clicking the lock icon multiple times...</p>}
      </div>

      {/* Quick Reference */}
      <div className="p-6 bg-gradient-to-br from-violet-500/5 to-purple-500/5 rounded-2xl border border-violet-500/20">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <ArrowRight className="w-5 h-5 text-violet-400" />
          Quick Reference
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">for (init; cond; step)</code>
            <p className="text-xs text-slate-400 mt-2">The Classic: Best when you need the exact index number.</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-green-400 font-mono text-sm">for (const item of array)</code>
            <p className="text-xs text-slate-400 mt-2">The Modern Clean Way: Best when you only need the values, not indexes.</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-blue-400 font-mono text-sm">while (condition)</code>
            <p className="text-xs text-slate-400 mt-2">The Unknown: Best when you don&apos;t know how many times it will run.</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-cyan-400 font-mono text-sm">do {'{'} {'}'} while (cond)</code>
            <p className="text-xs text-slate-400 mt-2">The Guaranteed Run: Checks condition AFTER, ensuring it runs at least 1 time.</p>
          </div>
        </div>
      </div>

      {/* Quiz */}
      <Quiz
        question="In a for loop (for (let i = 0; i < 3; i++), what is the LAST value of i before the loop ends?"
        options={['2', '3', '4', 'undefined']}
        correctAnswer={1}
        explanation="The condition `i < 3` is checked BEFORE each iteration. When i becomes 3, `3 < 3` is false, so the loop stops. The body never runs with i = 3, but i holds the value 3 in memory after the loop finishes."
      />

      <Quiz
        question="What is the difference between break and continue?"
        options={[
          "break stops the whole script, continue stops the loop",
          "break exits the entire loop, continue skips only the current iteration",
          "break skips an iteration, continue exits the loop",
          "There is no difference, they do the same thing"
        ]}
        correctAnswer={1}
        explanation="break completely terminates the loop and execution jumps to the code immediately following the loop. continue only skips the remaining code in the current iteration and immediately jumps to the next iteration of the loop."
      />

      <Quiz
        question="How many times will the body of a do...while loop run if the condition is false from the start?"
        options={['0 times', '1 time', 'Infinite times', 'It throws an error']}
        correctAnswer={1}
        explanation="The defining feature of a do...while loop is that the condition is evaluated AFTER the loop body executes. Therefore, even if the condition is false, the body will always execute exactly one time."
      />
      
      <Quiz
        question="Which loop should you use to iterate through an array if you DON'T need the index number?"
        options={['A standard for loop', 'A while loop', 'A for...of loop', 'A do...while loop']}
        correctAnswer={2}
        explanation="The for...of loop was created specifically for this! It automatically pulls out the values (items) from an array one by one without making you manually write out array[i], resulting in much cleaner code."
      />
    </div>
  );
};

export default Loops;