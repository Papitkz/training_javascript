import { useState, useCallback } from 'react';
import { CodeBlock, ExplanationBox } from '@/components/CodeBlock';
import { Filter, Map, Play, Lock, Unlock, Sparkles, Eye, EyeOff, RotateCcw, CheckCircle2, XCircle, Lightbulb, Code, Zap, AlertTriangle, ArrowRight } from 'lucide-react';
import { Quiz } from '@/components/Activity';

export const MapFilter = () => {
  // Activity state for 5-click reveal
  const [userCode, setUserCode] = useState(`const products = [
  { name: 'Laptop', price: 999, inStock: true },
  { name: 'Phone', price: 699, inStock: false },
  { name: 'Headphones', price: 199, inStock: true },
  { name: 'Mouse', price: 49, inStock: true },
  { name: 'Keyboard', price: 129, inStock: false }
];

// 1. Filter to keep only items that are in stock


// 2. Map the filtered items to formatted strings: "Name - $Price"


// Log the final result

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
      code.includes('.filter(') && 
      code.includes('.map(') &&
      code.includes('=>') &&
      code.includes('inStock');

    setResult({
      success: isValid,
      message: isValid 
        ? '🎉 Perfect! You\'ve successfully chained map and filter to transform data like a pro!' 
        : '❌ Not quite. Make sure to use .filter() to check inStock, then chain .map() to format the strings!'
    });
  };

  const resetActivity = () => {
    setUserCode(`const products = [
  { name: 'Laptop', price: 999, inStock: true },
  { name: 'Phone', price: 699, inStock: false },
  { name: 'Headphones', price: 199, inStock: true },
  { name: 'Mouse', price: 49, inStock: true },
  { name: 'Keyboard', price: 129, inStock: false }
];

// 1. Filter to keep only items that are in stock


// 2. Map the filtered items to formatted strings: "Name - $Price"


// Log the final result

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
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
          <Filter className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Map &amp; Filter</h1>
          <p className="text-slate-400">The core of modern array data transformation</p>
        </div>
      </div>

      {/* Introduction */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">1</div>
          <h2 className="text-xl font-bold text-white">The Data Assembly Line</h2>
        </div>
        
        <p className="text-slate-300 mb-4 leading-relaxed">
          Instead of writing messy `for` loops to modify arrays, modern JavaScript uses 
          <strong className="text-white"> functional array methods</strong>. Think of it like an assembly line: 
          data goes in, gets transformed or filtered by a function, and a brand new array comes out.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <Map className="w-6 h-6 text-blue-400" />
              <h3 className="font-semibold text-blue-400">map() - The Shaper</h3>
            </div>
            <p className="text-sm text-slate-300 mb-2">
              Takes an array, passes each item through a function, and returns a <strong className="text-white">new array</strong> of the exact same length with transformed values.
            </p>
            <div className="bg-slate-900/50 p-2 rounded font-mono text-xs text-slate-400">
              <span className="text-slate-500">[1, 2, 3]</span> <span className="text-blue-400">.map(x =&gt; x * 2)</span> <span className="text-slate-500">→</span> <span className="text-green-400">[2, 4, 6]</span>
            </div>
          </div>

          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <Filter className="w-6 h-6 text-green-400" />
              <h3 className="font-semibold text-green-400">filter() - The Sieve</h3>
            </div>
            <p className="text-sm text-slate-300 mb-2">
              Takes an array, tests each item against a condition (returns true/false), and returns a <strong className="text-white">new array</strong> containing only the items that passed.
            </p>
            <div className="bg-slate-900/50 p-2 rounded font-mono text-xs text-slate-400">
              <span className="text-slate-500">[1, 2, 3, 4]</span> <span className="text-green-400">.filter(x =&gt; x &gt; 2)</span> <span className="text-slate-500">→</span> <span className="text-amber-400">[3, 4]</span>
            </div>
          </div>
        </div>

        <ExplanationBox type="tip" title="The Golden Rule of Map/Filter">
          Both methods <strong className="text-white">never modify the original array</strong>. They return brand new arrays. 
          This concept, called <em>immutability</em>, prevents bugs where you accidentally destroy data.
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* map() Method */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">2</div>
          <h2 className="text-xl font-bold text-white">The map() Method</h2>
        </div>
        
        <CodeBlock
          filename="map-method.js"
          code={`const numbers = [1, 4, 9, 16];

// Double each number
const doubled = numbers.map(num => num * 2);

console.log(doubled);  // [2, 8, 18, 32]
console.log(numbers);  // [1, 4, 9, 16] (UNCHANGED!)

// Anatomy of map:
// array.map( (element, index, originalArray) => { return newValue; } )`}
          highlightLines={[4, 5, 6, 9]}
          explanations={{
            4: 'map() loops through the array automatically',
            5: 'Returns a brand new array',
            6: 'Original array is completely safe and untouched',
            9: 'The callback receives the element, its index, and the original array'
          }}
        />

        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 mt-6">
          <h3 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            The #1 map() Mistake
          </h3>
          <CodeBlock
            code={`const users = [{ name: 'John' }, { name: 'Jane' }];

// ❌ WRONG: Forgetting to return a value
const bad = users.map(user => {
  user.name.toUpperCase(); // Does the math, but throws it away!
});
console.log(bad); // [undefined, undefined]

// ✅ CORRECT: Always return the new value
const good = users.map(user => {
  return user.name.toUpperCase(); // Return it!
});

// ✅ EVEN SHORTER: Implicit return (no curly braces)
const best = users.map(user => user.name.toUpperCase());
console.log(best); // ['JOHN', 'JANE']`}
            showLineNumbers={false}
            highlightLines={[5, 6, 13, 17]}
          />
        </div>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mt-6">
          <h3 className="font-semibold text-white mb-3">Real-World map() Examples</h3>
          <CodeBlock
            code={`// 1. Extract specific data from objects
const users = [{ name: 'John', age: 30 }, { name: 'Jane', age: 25 }];
const names = users.map(user => user.name); // ['John', 'Jane']

// 2. Add a new calculated property
const products = [{ price: 10 }, { price: 20 }];
const withTax = products.map(p => ({ ...p, total: p.price * 1.2 }));
// [{ price: 10, total: 12 }, { price: 20, total: 24 }]

// 3. Convert data types (Numbers to Strings)
const ids = [101, 202, 303];
const strings = ids.map(id => String(id)); // ['101', '202', '303']`}
            showLineNumbers={false}
            highlightLines={[3, 7, 11]}
          />
        </div>
      </section>

      <div className="section-divider" />

      {/* filter() Method */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">3</div>
          <h2 className="text-xl font-bold text-white">The filter() Method</h2>
        </div>
        
        <CodeBlock
          filename="filter-method.js"
          code={`const words = ['spray', 'limit', 'elite', 'exuberant', 'destruction'];

// Keep only words longer than 6 characters
const longWords = words.filter(word => word.length > 6);

console.log(longWords);  // ['exuberant', 'destruction', 'present']
console.log(words);      // Original unchanged

// Anatomy of filter:
// array.filter( (element, index, array) => { return true/false; } )`}
          highlightLines={[4, 5, 6, 9]}
          explanations={{
            4: 'filter() passes each element to the callback',
            5: 'If callback returns true, element is kept. If false, it is dropped.',
            6: 'Notice the new array is shorter than the original!'
          }}
        />

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mt-6">
          <h3 className="font-semibold text-white mb-3">Real-World filter() Examples</h3>
          <CodeBlock
            code={`const students = [
  { name: 'Quincy', grade: 96 },
  { name: 'Jason', grade: 84 },
  { name: 'Alexis', grade: 100 },
  { name: 'Sam', grade: 65 }
];

// 1. Filter by numeric threshold
const honorRoll = students.filter(s => s.grade >= 90);

// 2. Filter by boolean property
const activeUsers = users.filter(u => u.isActive === true);

// 3. Search/Match string pattern
const target = students.filter(s => s.name.startsWith('J'));
// [{ name: 'Jason', grade: 84 }]`}
            showLineNumbers={false}
            highlightLines={[9, 12, 15]}
          />
        </div>
      </section>

      <div className="section-divider" />

      {/* Chaining (The Exciting Part) */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">4</div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-400" />
            Method Chaining (The Magic)
          </h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Because <code className="text-yellow-400">map()</code> and <code className="text-yellow-400">filter()</code> 
          return arrays, you can attach another array method directly to the result. This creates clean, readable data pipelines!
        </p>

        <CodeBlock
          filename="chaining.js"
          code={`const students = [
  { name: 'Alice', grade: 85, passed: true },
  { name: 'Bob', grade: 92, passed: true },
  { name: 'Charlie', grade: 78, passed: false },
  { name: 'Diana', grade: 95, passed: true }
];

// Step 1: Filter passing students
// Step 2: Map to uppercase names
const honorRoll = students
  .filter(student => student.grade >= 90)
  .map(student => student.name.toUpperCase());

console.log(honorRoll);  // ['BOB', 'DIANA']`}
          highlightLines={[10, 11, 12]}
          explanations={{
            10: 'Step 1: Creates a smaller array of just Bob and Diana',
            11: 'Step 2: Takes that smaller array and transforms the names',
            12: 'Final result is a clean array of formatted strings'
          }}
        />

        <ExplanationBox type="tip" title="Readability Tip">
          Always put each method on a new line when chaining. Start with <code>filter()</code> first (to reduce the data size) before using <code>map()</code> (to transform it). This makes your code execute faster!
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* PRACTICE ACTIVITY with 5-Click Hidden Solution */}
      <div className="mt-8 p-6 bg-gradient-to-br from-slate-900/80 to-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Play className="w-5 h-5 text-teal-400" />
              Practice Activity: E-Commerce Inventory
            </h3>
            <p className="text-slate-400 text-sm mt-1">Use chaining to filter and format product data</p>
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
                    className="text-teal-500/50 transition-all duration-300" />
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
            <li>Use <code className="text-yellow-400">.filter()</code> to keep only products where <code>inStock === true</code>.</li>
            <li>Chain <code className="text-yellow-400">.map()</code> to transform the result into strings formatted like <code>&quot;Laptop - $999&quot;</code>.</li>
            <li>Log the final array.</li>
          </ol>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Code className="w-4 h-4 text-teal-400" />
              Your JavaScript Code:
            </label>
            <button onClick={resetActivity} className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1">
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
          <textarea
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            className="w-full h-72 p-4 bg-[#0d1117] text-slate-300 font-mono text-sm rounded-xl border border-slate-700 focus:border-teal-500/50 focus:outline-none focus:ring-2 focus:ring-teal-500/20 resize-none transition-all"
            spellCheck={false}
          />
        </div>

        <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-xs font-semibold text-amber-400 mb-2">💡 Hints:</p>
          <ul className="space-y-1">
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Chain them: <code>products.filter(...).map(...)</code>
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Use template literals in map: <code>p =&gt; {'`\${p.name} - $\${p.price}`'}</code>
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Remember: filter uses a true/false condition. map uses a return value.
            </li>
          </ul>
        </div>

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
              <code className="text-sm text-green-300 font-mono">{`const products = [
  { name: 'Laptop', price: 999, inStock: true },
  { name: 'Phone', price: 699, inStock: false },
  { name: 'Headphones', price: 199, inStock: true },
  { name: 'Mouse', price: 49, inStock: true },
  { name: 'Keyboard', price: 129, inStock: false }
];

// 1. Filter to keep only items that are in stock
// 2. Map the filtered items to formatted strings: "Name - $Price"

const availableProducts = products
  .filter(product => product.inStock === true)
  .map(product => \`\${product.name} - $\${product.price}\`);

// Log the final result
console.log(availableProducts); 
// ["Laptop - $999", "Headphones - $199", "Mouse - $49"]`}</code>
            </pre>
            <p className="text-xs text-slate-500 mt-2">⚠️ Try to understand the solution before copying it!</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={checkSolution}
            className="flex-1 py-2.5 px-4 bg-teal-600 hover:bg-teal-500 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-teal-600/20"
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
      <div className="p-6 bg-gradient-to-br from-teal-500/5 to-emerald-500/5 rounded-2xl border border-teal-500/20">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <ArrowRight className="w-5 h-5 text-teal-400" />
          Quick Reference
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-blue-400 font-mono text-sm">.map(x =&gt; x * 2)</code>
            <p className="text-xs text-slate-400 mt-2">1-to-1 transformation</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-green-400 font-mono text-sm">.filter(x =&gt; x &gt; 5)</code>
            <p className="text-xs text-slate-400 mt-2">Keep items matching condition</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">.filter().map()</code>
            <p className="text-xs text-slate-400 mt-2">Chain for powerful pipelines</p>
          </div>
        </div>
      </div>

      {/* Quiz */}
      <Quiz
        question="What does [1, 2, 3].map(x => x * 2) return?"
        options={['[1, 2, 3]', '[2, 4, 6]', '[1, 4, 9]', '6']}
        correctAnswer={1}
        explanation="map() applies the function (x => x * 2) to each element: 1*2=2, 2*2=4, 3*2=6. The result is a new array [2, 4, 6]. The original array [1, 2, 3] remains unchanged."
      />

      <Quiz
        question="What will this code return?\n\n[1, 2, 3, 4, 5].filter(x => x % 2 === 0)"
        options={['[1, 3, 5]', '[2, 4]', '[true, false, true, false, true]', '0']}
        correctAnswer={1}
        explanation="filter() tests each number against the condition x % 2 === 0 (is even). 1 is odd (false), 2 is even (true), 3 is odd (false), 4 is even (true), 5 is odd (false). It returns a new array containing only the items that returned true: [2, 4]."
      />

      <Quiz
        question="Why is it recommended to put .filter() BEFORE .map() when chaining?"
        options={[
          "filter() is slower than map()",
          "map() cannot be called after filter()",
          "It reduces the array size first, making map() process fewer items",
          "The code looks cleaner that way"
        ]}
        correctAnswer={2}
        explanation="Performance! If you map first, you transform EVERY item. If you filter first, you remove unwanted items, meaning the subsequent map() has fewer items to loop over. Always reduce your dataset before transforming it."
      />
    </div>
  );
};

export default MapFilter;