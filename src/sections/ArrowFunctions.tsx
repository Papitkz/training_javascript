import { useState, useCallback } from 'react';
import { CodeBlock, ExplanationBox } from '@/components/CodeBlock';
import { ArrowRight, Play, Lock, Unlock, Sparkles, Eye, EyeOff, RotateCcw, CheckCircle2, XCircle, Lightbulb, Code, Zap, AlertTriangle, BookOpen } from 'lucide-react';
import { Quiz } from '@/components/Activity';

export const ArrowFunctions = () => {
  // Activity state for 5-click reveal
  const [userCode, setUserCode] = useState(`// Modernize the Code: Convert to Arrow Functions
let numbers = [1, 2, 3, 4, 5];

// 1. Convert this map callback to an arrow function
let doubled = numbers.map(function(n) {
  return n * 2;
});

// 2. Convert this filter callback to an arrow function
let evens = numbers.filter(function(n) {
  return n % 2 === 0;
});

// 3. Convert this setTimeout callback to an arrow function
setTimeout(function() {
  console.log("1 second passed");
}, 1000);

// Log the results to verify they work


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
      code.includes('=>') && 
      code.includes('.map(') &&
      code.includes('.filter(') &&
      !code.includes('function(n)');

    setResult({
      success: isValid,
      message: isValid 
        ? '🎉 Perfect! You\'ve successfully refactored the code into modern arrow functions!' 
        : '❌ Not quite. Make sure to replace ALL `function()` callbacks with `=>`, and use implicit returns!'
    });
  };

  const resetActivity = () => {
    setUserCode(`// Modernize the Code: Convert to Arrow Functions
let numbers = [1, 2, 3, 4, 5];

// 1. Convert this map callback to an arrow function
let doubled = numbers.map(function(n) {
  return n * 2;
});

// 2. Convert this filter callback to an arrow function
let evens = numbers.filter(function(n) {
  return n % 2 === 0;
});

// 3. Convert this setTimeout callback to an arrow function
setTimeout(function() {
  console.log("1 second passed");
}, 1000);

// Log the results to verify they work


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
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
          <ArrowRight className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Arrow Functions</h1>
          <p className="text-slate-400">A modern, concise way to write functions in ES6+</p>
        </div>
      </div>

      {/* The Problem & The Solution */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">1</div>
          <h2 className="text-xl font-bold text-white">The Problem &amp; The Solution</h2>
        </div>
        
        <p className="text-slate-300 mb-4 leading-relaxed">
          Before ES6, writing callbacks (functions passed to other functions) was verbose and sometimes confusing 
          due to how <code className="text-yellow-400">this</code> behaved. Arrow functions were introduced to solve this.
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
            <h3 className="font-semibold text-red-400 mb-2 text-sm">❌ Old Way (Verbose)</h3>
            <CodeBlock
              code={`let users = ['Alice', 'Bob'];

let lengths = users.map(function(user) {
  return user.length;
});
// 5 lines of code for a simple task`}
              showLineNumbers={false}
            />
          </div>
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
            <h3 className="font-semibold text-green-400 mb-2 text-sm">✅ New Way (Arrow)</h3>
            <CodeBlock
              code={`let users = ['Alice', 'Bob'];

let lengths = users.map(user => user.length);
// 1 line of code! Clean and readable.`}
              showLineNumbers={false}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Basic Syntax */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">2</div>
          <h2 className="text-xl font-bold text-white">Basic Syntax (The Fat Arrow)</h2>
        </div>
        
        <p className="text-slate-300 mb-4 leading-relaxed">
          It&apos;s called a &quot;fat arrow&quot; because it uses <code className="text-yellow-400">=&gt;</code> instead of the <code className="text-yellow-400">function</code> keyword.
        </p>

        <CodeBlock
          filename="arrow-function.js"
          code={`// Arrow function syntax
let func = (arg1, arg2) => expression;

// Example: Sum two numbers
let sum = (a, b) => a + b;

/* This arrow function is a shorter form of:
let sum = function(a, b) {
  return a + b;
};
*/

console.log(sum(1, 2));  // 3
console.log(sum(10, 20)); // 30`}
          highlightLines={[9, 11, 12, 13, 14, 15]}
          explanations={{
            9: 'Parameters go in parentheses before the arrow',
            11: 'The expression after => is evaluated and implicitly returned',
            14: 'Calling an arrow function works exactly the same way'
          }}
        />

        <ExplanationBox type="tip" title="Why Arrow Functions?">
          <ul className="list-disc list-inside mt-2 text-sm space-y-1">
            <li><strong>Shorter syntax</strong> - Less boilerplate code to write and read</li>
            <li><strong>Implicit return</strong> - Single expressions don&apos;t need the return keyword</li>
            <li><strong>Lexical this</strong> - Inherits <code>this</code> from the surrounding code (no more <code>var self = this</code>)</li>
            <li><strong>Great for callbacks</strong> - Perfect for array methods like map and filter</li>
          </ul>
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Parameter Rules */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">3</div>
          <h2 className="text-xl font-bold text-white">Parameter Parentheses Rules</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
            <h3 className="font-semibold text-green-400 mb-2 text-sm">Zero Parameters</h3>
            <p className="text-xs text-slate-400 mb-2">Empty parentheses required:</p>
            <CodeBlock code={`let sayHi = () => console.log("Hi");`} showLineNumbers={false} />
          </div>
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
            <h3 className="font-semibold text-blue-400 mb-2 text-sm">One Parameter</h3>
            <p className="text-xs text-slate-400 mb-2">Parentheses are optional:</p>
            <CodeBlock code={`let double = n => n * 2;\nlet double = (n) => n * 2;`} showLineNumbers={false} />
          </div>
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-4">
            <h3 className="font-semibold text-purple-400 mb-2 text-sm">Multiple Parameters</h3>
            <p className="text-xs text-slate-400 mb-2">Parentheses required:</p>
            <CodeBlock code={`let sum = (a, b) => a + b;`} showLineNumbers={false} />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Body vs Expression */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">4</div>
          <h2 className="text-xl font-bold text-white">Body Blocks vs Single Expressions</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          The biggest &quot;gotcha&quot; with arrow functions is understanding the difference between an expression body and a block body.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-green-400 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4" /> Expression Body (Concise)
            </h3>
            <p className="text-xs text-slate-400 mb-2">No curly braces. Implicitly returns the value.</p>
            <CodeBlock
              code={`// ✅ Returns n * 2
let double = n => n * 2;

// ✅ Returns boolean
let isEven = n => n % 2 === 0;`}
              showLineNumbers={false}
            />
          </div>

          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Block Body (Verbose)
            </h3>
            <p className="text-xs text-slate-400 mb-2">Uses curly braces. <strong>Requires explicit return!</strong></p>
            <CodeBlock
              code={`// ❌ Returns undefined!
let double = n => {
  n * 2;
};

// ✅ Correct
let double = n => {
  return n * 2;
};`}
              showLineNumbers={false}
            />
          </div>
        </div>

        <CodeBlock
          filename="multiline-arrow.js"
          code={`// When you need multiple statements
let calculateTotal = (items, tax) => {
  let subtotal = 0;
  for (let item of items) {
    subtotal += item.price;
  }
  let total = subtotal + (subtotal * tax);
  return total.toFixed(2); // Explicit return needed here
};

let cart = [{ price: 10 }, { price: 20 }];
console.log(calculateTotal(cart, 0.05)); // "31.50"`}
          highlightLines={[2, 9]}
          explanations={{
            2: 'Curly braces mean you MUST use "return" to give back a value',
            9: 'Without this return statement, the function would return undefined'
          }}
        />
      </section>

      <div className="section-divider" />

      {/* Returning Objects */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">5</div>
          <h2 className="text-xl font-bold text-white">Returning Objects (The Parentheses Trick)</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          If you want to implicitly return an object, you can&apos;t just use curly braces <code className="text-yellow-400">{`{}`}</code> because JavaScript thinks it&apos;s a function body. 
          You must wrap the object in parentheses <code className="text-yellow-400">()</code>.
        </p>

        <CodeBlock
          filename="returning-objects.js"
          code={`// ❌ BUG: JS thinks { is a function body, not an object!
let createUser = (name, age) => {
  name: name,
  age: age
}; // Returns undefined!

// ✅ FIX: Wrap the object in parentheses
let createUser = (name, age) => ({
  name: name,
  age: age
});

console.log(createUser('Alice', 25)); 
// { name: 'Alice', age: 25 }

// With ES6 Property Shorthand (Even shorter!)
let createUser = (name, age) => ({ name, age });

console.log(createUser('Bob', 30)); 
// { name: 'Bob', age: 30 }`}
          highlightLines={[3, 4, 5, 6, 9, 10, 11, 12, 17]}
          explanations={{
            3: 'JS sees { and expects function statements, not object keys',
            6: 'Returns undefined because there is no return statement',
            9: 'Wrapping in () tells JS this is an object expression to return',
            17: 'If the key and variable name match, write it once!'
          }}
        />
      </section>

      <div className="section-divider" />

      {/* Lexical 'this' (The Real Superpower) */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">6</div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-yellow-400" />
            Lexical <code className="text-yellow-400">this</code> (The Real Superpower)
          </h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Unlike regular functions, arrow functions do not have their own <code className="text-yellow-400">this</code>. 
          They inherit <code className="text-yellow-400">this</code> from the surrounding &quot;parent&quot; scope (called lexical scoping).
        </p>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-6">
          <h3 className="font-semibold text-white mb-3">Real-World Example: Timers</h3>
          <CodeBlock
            filename="lexical-this.js"
            code={`function Timer() {
  this.seconds = 0;

  // ❌ BAD: Regular function creates its own 'this'
  // setTimeout(function() {
  //   this.seconds++; // Error! 'this' is undefined or Window
  // }, 1000);

  // ✅ GOOD: Arrow function inherits 'this' from Timer()
  setTimeout(() => {
    this.seconds++; 
    console.log(this.seconds); // 1 (Works perfectly!)
  }, 1000);
}

let myTimer = new Timer();`}
            highlightLines={[11, 12, 13]}
            explanations={{
              11: 'The arrow function looks up "this" from the parent (Timer function)',
              12: 'Because it inherits "this", it successfully accesses seconds',
              13: 'Without arrow functions, we would have to write: const self = this;'
            }}
          />
        </div>

        <ExplanationBox type="info" title="No bind(), call(), or apply()">
          Because arrow functions don&apos;t have their own <code>this</code>, trying to use <code>.bind()</code>, <code>.call()</code>, 
          or <code>.apply()</code> on an arrow function will silently fail and use the parent <code>this</code> instead.
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Syntax Comparison */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">7</div>
          <h2 className="text-xl font-bold text-white">Syntax Comparison</h2>
        </div>
        
        <div className="bg-slate-900/50 rounded-xl border border-slate-800 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-slate-300 bg-slate-800/50">
                <th className="text-left p-4">Type</th>
                <th className="text-left p-4">Code Example</th>
                <th className="text-left p-4">Use Case</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-800">
                <td className="p-4 text-blue-400 font-medium">Declaration</td>
                <td className="p-4 font-mono text-xs text-slate-300">{'function add(a, b) { return a + b; }'}</td>
                <td className="p-4 text-slate-400">Global/Top-level functions</td>
              </tr>
              <tr className="border-t border-slate-800">
                <td className="p-4 text-purple-400 font-medium">Expression</td>
                <td className="p-4 font-mono text-xs text-slate-300">{'let add = function(a, b) { return a + b; };'}</td>
                <td className="p-4 text-slate-400">Passing functions as values</td>
              </tr>
              <tr className="border-t border-slate-800 bg-cyan-500/5">
                <td className="p-4 text-cyan-400 font-medium">Arrow (Block)</td>
                <td className="p-4 font-mono text-xs text-slate-300">{'let add = (a, b) => { return a + b; };'}</td>
                <td className="p-4 text-slate-400">Multi-line logic</td>
              </tr>
              <tr className="border-t border-slate-800 bg-cyan-500/5">
                <td className="p-4 text-green-400 font-medium">Arrow (Concise)</td>
                <td className="p-4 font-mono text-xs text-slate-300">{'let add = (a, b) => a + b;'}</td>
                <td className="p-4 text-slate-400">Callbacks, short math</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="section-divider" />

      {/* When NOT to Use */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">8</div>
          <h2 className="text-xl font-bold text-white">When NOT to Use Arrow Functions</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Because they lack their own <code className="text-yellow-400">this</code>, there are specific places where arrows will cause bugs.
        </p>

        <div className="space-y-4">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-red-400 mb-3">1. Object Methods</h3>
            <CodeBlock
              code={`let user = {
  name: 'John',
  
  // ❌ BAD: 'this' points to Window/Global, not the object
  greetBad: () => console.log('Hello, ' + this.name),
  
  // ✅ GOOD: Regular function binds 'this' to the object
  greetGood() {
    console.log('Hello, ' + this.name);
  }
};

user.greetBad();  // Hello, undefined
user.greetGood(); // Hello, John`}
              showLineNumbers={false}
              highlightLines={[4, 7, 12, 13]}
            />
          </div>

          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-red-400 mb-3">2. Event Listeners needing dynamic `this`</h3>
            <CodeBlock
              code={`const button = document.querySelector('#myBtn');

// ❌ BAD: 'this' is the Window, not the button clicked
button.addEventListener('click', () => {
  this.classList.toggle('active'); // Error!
});

// ✅ GOOD: Regular function binds 'this' to the element
button.addEventListener('click', function() {
  this.classList.toggle('active'); // Works!
});`}
              showLineNumbers={false}
              highlightLines={[4, 9]}
            />
          </div>

          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-red-400 mb-3">3. Constructors</h3>
            <p className="text-xs text-slate-400 mb-2">Arrow functions cannot be used with the <code>new</code> keyword.</p>
            <CodeBlock
              code={`// ❌ BAD: TypeError: User is not a constructor
let User = (name) => {
  this.name = name;
};

// ✅ GOOD: Use regular function or ES6 Classes
function User(name) {
  this.name = name;
}
let john = new User('John');`}
              showLineNumbers={false}
              highlightLines={[3, 8]}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* PRACTICE ACTIVITY with 5-Click Hidden Solution */}
      <div className="mt-8 p-6 bg-gradient-to-br from-slate-900/80 to-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
        {/* Activity Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Play className="w-5 h-5 text-cyan-400" />
              Practice Activity: Modernize the Codebase
            </h3>
            <p className="text-slate-400 text-sm mt-1">Refactor old-style callbacks into modern arrow functions</p>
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
                    className="text-cyan-500/50 transition-all duration-300" />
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
            <li>Convert the <code className="text-yellow-400">.map()</code> callback to a one-line arrow function.</li>
            <li>Convert the <code className="text-yellow-400">.filter()</code> callback to a one-line arrow function.</li>
            <li>Convert the <code className="text-yellow-400">setTimeout</code> callback to an arrow function.</li>
            <li>Log <code>doubled</code> and <code>evens</code> to verify they work.</li>
          </ol>
        </div>

        {/* Code Editor */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Code className="w-4 h-4 text-cyan-400" />
              Your JavaScript Code:
            </label>
            <button onClick={resetActivity} className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1">
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
          <textarea
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            className="w-full h-72 p-4 bg-[#0d1117] text-slate-300 font-mono text-sm rounded-xl border border-slate-700 focus:border-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 resize-none transition-all"
            spellCheck={false}
          />
        </div>

        {/* Hints */}
        <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-xs font-semibold text-amber-400 mb-2">💡 Hints:</p>
          <ul className="space-y-1">
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Remove <code>function(n)</code> and replace it with just <code>n =&gt;</code>
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Remove the curly braces <code>{'{}'}</code> and the <code>return</code> keyword to use implicit return.
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              If an arrow function has no parameters, you still need empty parentheses: <code>() =&gt; ...</code>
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
              <code className="text-sm text-green-300 font-mono">{`// Modernize the Code: Convert to Arrow Functions
let numbers = [1, 2, 3, 4, 5];

// 1. Convert this map callback to an arrow function
let doubled = numbers.map(n => n * 2);

// 2. Convert this filter callback to an arrow function
let evens = numbers.filter(n => n % 2 === 0);

// 3. Convert this setTimeout callback to an arrow function
setTimeout(() => console.log("1 second passed"), 1000);

// Log the results to verify they work
console.log(doubled); // [2, 4, 6, 8, 10]
console.log(evens);   // [2, 4]`}</code>
            </pre>
            <p className="text-xs text-slate-500 mt-2">⚠️ Try to understand the solution before copying it!</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={checkSolution}
            className="flex-1 py-2.5 px-4 bg-cyan-600 hover:bg-cyan-500 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-cyan-600/20"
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
      <div className="p-6 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-2xl border border-cyan-500/20">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <ArrowRight className="w-5 h-5 text-cyan-400" />
          Quick Reference
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-green-400 font-mono text-sm">x =&gt; x * 2</code>
            <p className="text-xs text-slate-400 mt-2">Implicit return (No braces)</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-red-400 font-mono text-sm">x =&gt; {'{ x * 2; }'}</code>
            <p className="text-xs text-slate-400 mt-2">Returns undefined! (Missing return)</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">x =&gt; ({'{ key: x }'})</code>
            <p className="text-xs text-slate-400 mt-2">Returning an object (Wrap in parens)</p>
          </div>
        </div>
      </div>

      {/* Quiz */}
      <Quiz
        question="What is the output of: const fn = () => { 5; }; console.log(fn());"
        options={['5', 'undefined', 'null', 'Error']}
        correctAnswer={1}
        explanation="With curly braces, arrow functions require an explicit return statement. Since there's no return, the function returns undefined. To return 5, it should be: const fn = () => 5; (no braces) or const fn = () => { return 5; };"
      />

      <Quiz
        question="How do you implicitly return an object from an arrow function?"
        options={[
          "x => { key: x }",
          "x => return { key: x }",
          "x => ({ key: x })",
          "x => (key: x)"
        ]}
        correctAnswer={2}
        explanation="To return an object literal from a concise arrow function, you must wrap the object in parentheses (). Without them, JavaScript interprets the curly braces as the function body block, not an object."
      />

      <Quiz
        question="Why is the arrow function preferred inside setTimeout when using 'this'?"
        options={[
          "It runs faster than regular functions",
          "It inherits 'this' from the parent scope (lexical this)",
          "It automatically binds 'this' to the window",
          "Regular functions are not allowed in setTimeout"
        ]}
        correctAnswer={1}
        explanation="Arrow functions do not have their own 'this' context. They inherit 'this' from the surrounding scope where they are defined (lexical scoping). This prevents the common bug where 'this' becomes undefined or points to the global object inside callbacks."
      />
    </div>
  );
};

export default ArrowFunctions;