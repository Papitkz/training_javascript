import { useState, useCallback } from 'react';
import { CodeBlock, ExplanationBox } from '@/components/CodeBlock';
import { FunctionSquare, Play, Lock, Unlock, Sparkles, Eye, EyeOff, RotateCcw, CheckCircle2, XCircle, Lightbulb, Code, ArrowRight,  BookOpen, } from 'lucide-react';
import { Quiz } from '@/components/Activity';

export const Functions = () => {
  // Activity state for 5-click reveal
  const [userCode, setUserCode] = useState(`// Shopping Cart Helper Functions

let prices = [15, 25, 10];

// 1. Create 'calculateTotal' that takes an array of prices and returns the sum



// 2. Create 'formatPrice' that takes a number and returns "$" + the number



// 3. Create an ARROW function 'applyDiscount' that takes price and percent, returns discounted price



// Test your functions here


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
      code.includes('function') && 
      code.includes('return') &&
      code.includes('=>') && // Check for arrow function
      code.includes('console.log');

    setResult({
      success: isValid,
      message: isValid 
        ? '🎉 Amazing! You\'ve mastered function declarations, returns, and arrow functions!' 
        : '❌ Not quite. Make sure to use standard functions, return values, and an arrow function (=>)!'
    });
  };

  const resetActivity = () => {
    setUserCode(`// Shopping Cart Helper Functions

let prices = [15, 25, 10];

// 1. Create 'calculateTotal' that takes an array of prices and returns the sum



// 2. Create 'formatPrice' that takes a number and returns "$" + the number



// 3. Create an ARROW function 'applyDiscount' that takes price and percent, returns discounted price



// Test your functions here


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
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
          <FunctionSquare className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Functions</h1>
          <p className="text-slate-400">The building blocks of JavaScript programs</p>
        </div>
      </div>

      {/* What are Functions */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">1</div>
          <h2 className="text-xl font-bold text-white">What are Functions?</h2>
        </div>
        
        <p className="text-slate-300 mb-4 leading-relaxed">
          Quite often we need to perform a similar action in many places of the script. 
          Functions are the main &quot;building blocks&quot; of the program. They allow the code to be called many times without repetition.
        </p>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-6">
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            The Recipe Analogy
          </h3>
          <div className="grid md:grid-cols-3 gap-4 text-center text-sm">
            <div className="bg-slate-800/50 rounded-lg p-3">
              <div className="text-2xl mb-1">📝</div>
              <p className="text-slate-300 font-semibold">Define</p>
              <p className="text-xs text-slate-500">Writing the recipe</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-3">
              <div className="text-2xl mb-1">📦</div>
              <p className="text-slate-300 font-semibold">Parameters</p>
              <p className="text-xs text-slate-500">The ingredients</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-3">
              <div className="text-2xl mb-1">▶️</div>
              <p className="text-slate-300 font-semibold">Call/Invoke</p>
              <p className="text-xs text-slate-500">Cooking the meal</p>
            </div>
          </div>
        </div>

        <CodeBlock
          filename="function-declaration.js"
          code={`// Function Declaration
function showMessage() {
  console.log('Hello everyone!');
}

// Call the function
showMessage();  // Hello everyone!
showMessage();  // Hello everyone!

// Functions can call other functions
function showGreeting() {
  showMessage();
  console.log('How are you?');
}

showGreeting();`}
          highlightLines={[2, 3, 4, 7, 8, 12, 13, 14, 15, 17]}
          explanations={{
            2: 'function keyword starts the declaration',
            3: 'showMessage is the function name (use camelCase)',
            4: 'Code inside curly braces is the function body',
            7: 'Parentheses () execute the function',
            12: 'Functions can contain any valid JavaScript',
            13: 'Including calling other functions!'
          }}
        />

        <ExplanationBox type="tip" title="Why Use Functions?">
          <ul className="list-disc list-inside mt-2 text-sm space-y-1">
            <li><strong>Avoid code duplication</strong> - Write once, use many times</li>
            <li><strong>Organize code</strong> - Group related actions together</li>
            <li><strong>Make code readable</strong> - <code>calculateTotal()</code> is clearer than 10 lines of math</li>
            <li><strong>Easier maintenance</strong> - Fix a bug in one place, fixes it everywhere</li>
          </ul>
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Function Parameters */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">2</div>
          <h2 className="text-xl font-bold text-white">Function Parameters</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          We can pass arbitrary data to functions using <strong className="text-white">parameters</strong> 
          (also called function arguments).
        </p>

        <CodeBlock
          filename="parameters.js"
          code={`// Function with parameters
function showMessage(from, text) {
  console.log(from + ': ' + text);
}

// Call with arguments
showMessage('Ann', 'Hello!');        // Ann: Hello!
showMessage('Bob', "What's up?");    // Bob: What's up?

// What if we pass too few arguments?
showMessage('Alice'); 
// Alice: undefined (text becomes undefined)

// What if we pass too many?
showMessage('Ann', 'Hi', 'Extra', 'Data');
// Ann: Hi (Extra data is ignored)`}
          highlightLines={[2, 6, 7, 11, 12, 15]}
          explanations={{
            2: 'from and text are parameters (local variables)',
            6: 'Ann becomes from, Hello! becomes text',
            12: 'Missing arguments become undefined',
            15: 'Extra arguments are simply ignored'
          }}
        />

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-4">
          <h3 className="font-semibold text-white mb-3">Default Parameters (ES6)</h3>
          <p className="text-sm text-slate-400 mb-3">
            If a parameter is not provided, we can specify a default value:
          </p>
          <CodeBlock
            code={`function greet(name = 'Guest', greeting = 'Hello') {
  console.log(greeting + ', ' + name + '!');
}

greet('Alice');                  // Hello, Alice!
greet();                         // Hello, Guest!
greet('Bob', 'Howdy');           // Howdy, Bob!
greet(undefined, 'Greetings');   // Greetings, Guest!`}
            showLineNumbers={false}
          />
        </div>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
          <h3 className="font-semibold text-white mb-3">Rest Parameters (...)</h3>
          <p className="text-sm text-slate-400 mb-3">
            If you don&apos;t know how many arguments will be passed, use the rest parameter syntax (<code className="text-yellow-400">...</code>):
          </p>
          <CodeBlock
            code={`function sumAll(...numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}

console.log(sumAll(1, 2));        // 3
console.log(sumAll(1, 2, 3, 4));  // 10`}
            showLineNumbers={false}
          />
        </div>
      </section>

      <div className="section-divider" />

      {/* Returning Values */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">3</div>
          <h2 className="text-xl font-bold text-white">Returning Values</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          A function can return a value back into the calling code as the result using the 
          <code className="text-yellow-400">return</code> keyword. The function immediately stops executing when it hits <code className="text-yellow-400">return</code>.
        </p>

        <CodeBlock
          filename="return.js"
          code={`// Function that returns a value
function sum(a, b) {
  return a + b; // Immediately exits and sends back a + b
  console.log('This never runs'); // Dead code!
}

// Capture the return value
let result = sum(1, 2);
console.log(result);  // 3

// Use directly in expressions
console.log(sum(5, 3) * 2);  // 16

// Returning an object (to return "multiple" values)
function getUser() {
  return { name: 'Alice', age: 25 }; // Wrap in { }
}

let user = getUser();
console.log(user.name); // Alice`}
          highlightLines={[3, 4, 8, 12, 17, 21]}
          explanations={{
            3: 'return sends the value back and EXITS the function immediately',
            4: 'Any code after return is unreachable',
            8: 'Store the returned value in a variable',
            12: 'Returned values can be used directly in math',
            17: 'Return an object to bundle multiple related values'
          }}
        />

        <ExplanationBox type="warning" title="Empty return or no return">
          If a function doesn&apos;t have a return statement, it returns <code className="text-yellow-400">undefined</code>.
          <CodeBlock
            code={`function doNothing() { /* no return */ }
function returnEmpty() { return; }

console.log(doNothing());    // undefined
console.log(returnEmpty());  // undefined`}
            showLineNumbers={false}
          />
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Local vs Outer Variables */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">4</div>
          <h2 className="text-xl font-bold text-white">Local vs Outer Variables</h2>
        </div>
        
        <div className="space-y-4">
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">Outer Variables (Side Effects)</h3>
            <p className="text-sm text-slate-400 mb-3">
              A function can access and MODIFY outer variables. This is called a &quot;side effect&quot;.
            </p>
            <CodeBlock
              code={`let userName = 'John';

function setName(newName) {
  userName = newName; // Modifying outer variable!
}

setName('Alice');
console.log(userName); // Alice (changed!)

// ⚠️ This makes code harder to debug. Prefer returning values!`}
              showLineNumbers={false}
            />
          </div>

          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">Shadowing</h3>
            <p className="text-sm text-slate-400 mb-3">
              If a local variable has the same name as an outer variable, the local one hides (shadows) the outer one.
            </p>
            <CodeBlock
              code={`let userName = 'John';

function showMessage() {
  let userName = 'Bob'; // Creates a NEW local variable
  let message = 'Hello, ' + userName;
  console.log(message);  // Hello, Bob (local)
}

showMessage();           // Bob
console.log(userName);   // John (outer is unchanged)`}
              showLineNumbers={false}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Function Expressions */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">5</div>
          <h2 className="text-xl font-bold text-white">Function Expressions & Callbacks</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          In JavaScript, a function is a value. We can create a function and assign it to a variable just like a string or number.
        </p>

        <CodeBlock
          filename="function-expression.js"
          code={`// Function Declaration (Hoisted)
function sayHi() { console.log("Hi"); }

// Function Expression (NOT Hoisted)
let sayHello = function() {
  console.log("Hello");
};

// Copy function to another variable
let fn = sayHello;
fn(); // "Hello"`}
        />

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-4">
          <h3 className="font-semibold text-white mb-3">Callback Functions</h3>
          <p className="text-sm text-slate-400 mb-3">
            Because functions are values, we can pass them as arguments to other functions!
          </p>
          <CodeBlock
            code={`function ask(question, yesFn, noFn) {
  // In a real browser, confirm() shows a popup
  // let answer = confirm(question);
  let answer = true; // Simulating "Yes" click
  
  if (answer) {
    yesFn(); // Call the function passed as argument
  } else {
    noFn();
  }
}

// Pass anonymous functions as callbacks
ask(
  "Do you agree?",
  function() { console.log("You agreed."); },
  function() { console.log("You canceled."); }
);
// Output: You agreed.`}
            showLineNumbers={false}
            highlightLines={[10, 11, 12]}
          />
        </div>

        <ExplanationBox type="info" title="Declaration vs Expression">
          <table className="w-full text-sm mt-2">
            <thead>
              <tr className="text-slate-400 border-b border-slate-700">
                <th className="text-left py-2">Feature</th>
                <th className="text-left py-2">Declaration</th>
                <th className="text-left py-2">Expression</th>
              </tr>
            </thead>
            <tbody className="text-slate-300">
              <tr><td className="py-2">Created</td><td>Before code runs</td><td>When execution reaches it</td></tr>
              <tr><td className="py-2">Hoisting</td><td className="text-green-400">✅ Can use before defined</td><td className="text-red-400">❌ Error if used early</td></tr>
              <tr><td className="py-2">Use Case</td><td>Main program functions</td><td>Callbacks, conditionals</td></tr>
            </tbody>
          </table>
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Arrow Functions */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">6</div>
          <h2 className="text-xl font-bold text-white">Arrow Functions (ES6)</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Arrow functions provide a shorter syntax for writing function expressions. They are heavily used in modern JavaScript.
        </p>

        <CodeBlock
          filename="arrow-functions.js"
          code={`// Regular Function Expression
let sum = function(a, b) {
  return a + b;
};

// Arrow Function (exactly the same)
let sumArrow = (a, b) => {
  return a + b;
};

// Even shorter: Implicit Return
// If the body is ONE expression, omit { } and return!
let sumShort = (a, b) => a + b;

// Single parameter? Omit parentheses!
let double = n => n * 2;

// No parameters? Use empty parentheses!
let sayHi = () => console.log("Hi!");`}
          highlightLines={[6, 7, 11, 15, 19]}
          explanations={{
            6: 'Replace "function" with "=>" after parameters',
            11: 'One-liners automatically return the value (Implicit Return)',
            15: 'If only one param, you can drop the ()',
            19: 'Zero params still require empty ()'
          }}
        />

        <ExplanationBox type="warning" title="Arrow Function Gotchas">
          <ul className="list-disc list-inside mt-2 text-sm space-y-2">
            <li>
              <strong className="text-white">No implicit return with blocks:</strong> If you use <code className="text-yellow-400">{`{ }`}</code>, you MUST write <code className="text-yellow-400">return</code>.
              <code className="block mt-1 text-xs text-red-400">{`let bad = (a,b) => { a + b; }; // returns undefined!`}</code>
              <code className="block text-xs text-green-400">{`let good = (a,b) => { return a + b; };`}</code>
            </li>
            <li>
              <strong className="text-white">No own `this`:</strong> Arrow functions do not have their own <code>this</code> context (great for callbacks, bad for object methods).
            </li>
          </ul>
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* PRACTICE ACTIVITY with 5-Click Hidden Solution */}
      <div className="mt-8 p-6 bg-gradient-to-br from-slate-900/80 to-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
        {/* Activity Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Play className="w-5 h-5 text-indigo-400" />
              Practice Activity: Shopping Cart Helpers
            </h3>
            <p className="text-slate-400 text-sm mt-1">Build functions to handle cart calculations</p>
          </div>

          {/* Secret Unlock Icon */}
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
                    className="text-indigo-500/50 transition-all duration-300" />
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

        {/* Instructions */}
        <div className="mb-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700/30">
          <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            Instructions:
          </h4>
          <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-400">
            <li>Create <code className="text-yellow-400">calculateTotal(prices)</code> that loops through the array and returns the sum.</li>
            <li>Create <code className="text-yellow-400">formatPrice(num)</code> that returns <code>&quot;$&quot; + num</code>.</li>
            <li>Create an <strong>ARROW FUNCTION</strong> <code className="text-yellow-400">applyDiscount = (price, percent) =&gt; ...</code> that returns the discounted price.</li>
            <li>Test them: log the formatted total, and log the formatted discounted price of $100 by 20%.</li>
          </ol>
        </div>

        {/* Code Editor */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Code className="w-4 h-4 text-indigo-400" />
              Your JavaScript Code:
            </label>
            <button onClick={resetActivity} className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1">
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
          <textarea
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            className="w-full h-72 p-4 bg-[#0d1117] text-slate-300 font-mono text-sm rounded-xl border border-slate-700 focus:border-indigo-500/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none transition-all"
            spellCheck={false}
          />
        </div>

        {/* Hints */}
        <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-xs font-semibold text-amber-400 mb-2">💡 Hints:</p>
          <ul className="space-y-1">
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Loop: <code>for (let p of prices) {'{'} total += p; {'}'}</code>
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Arrow implicit return: <code>(a, b) =&gt; a - b</code> (no return keyword!)
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Discount math: <code>price - (price * (percent / 100))</code>
            </li>
          </ul>
        </div>

        {/* Hidden Solution */}
        <div className={`overflow-hidden transition-all duration-500 ease-in-out mb-4 ${showSolution ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-green-400 flex items-center gap-2">
                <Eye className="w-4 h-4" /> Solution Revealed!
              </h4>
              <button onClick={() => setShowSolution(false)} className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1">
                <EyeOff className="w-3 h-3" /> Hide
              </button>
            </div>
            <pre className="p-3 bg-[#0d1117] rounded-lg overflow-x-auto">
              <code className="text-sm text-green-300 font-mono">{`// Shopping Cart Helper Functions

let prices = [15, 25, 10];

// 1. Create 'calculateTotal' that takes an array of prices and returns the sum
function calculateTotal(prices) {
  let total = 0;
  for (let price of prices) {
    total += price;
  }
  return total;
}

// 2. Create 'formatPrice' that takes a number and returns "$" + the number
function formatPrice(num) {
  return "$" + num;
}

// 3. Create an ARROW function 'applyDiscount' that takes price and percent, returns discounted price
let applyDiscount = (price, percent) => price - (price * (percent / 100));

// Test your functions here
let total = calculateTotal(prices);
console.log(formatPrice(total)); // $50

let discounted = applyDiscount(100, 20);
console.log(formatPrice(discounted)); // $80`}</code>
            </pre>
            <p className="text-xs text-slate-500 mt-2">⚠️ Try to understand the solution before copying it!</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={checkSolution}
            className="flex-1 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20"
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

        {/* Result Message */}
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
      <div className="p-6 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-2xl border border-indigo-500/20">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <ArrowRight className="w-5 h-5 text-indigo-400" />
          Quick Reference
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">function f(x) {'{}'}</code>
            <p className="text-xs text-slate-400 mt-2">Standard Declaration (Hoisted)</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">let f = function(x) {'{}'}</code>
            <p className="text-xs text-slate-400 mt-2">Expression (Not hoisted)</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">let f = (x) =&gt; x * 2</code>
            <p className="text-xs text-slate-400 mt-2">Arrow (Short, implicit return)</p>
          </div>
        </div>
      </div>

      {/* Quiz */}
      <Quiz
        question="What does a function return if it has no return statement?"
        options={['null', '0', 'undefined', 'false']}
        correctAnswer={2}
        explanation="If a function doesn't have a return statement, or has return without a value, it returns undefined by default."
      />

      <Quiz
        question="What is wrong with this arrow function: let calc = (a, b) => { a + b; };"
        options={[
          'Arrow functions cannot take two parameters',
          'It is missing the return keyword inside the curly braces',
          'Arrow functions cannot use curly braces',
          'Nothing, it works perfectly'
        ]}
        correctAnswer={1}
        explanation="When you use curly braces { } in an arrow function, it creates a function body, but it does NOT implicitly return. You must explicitly write 'return a + b;'. If you want implicit return, remove the curly braces: let calc = (a, b) => a + b;"
      />
    </div>
  );
};

export default Functions;