import { useState, useCallback } from 'react';
import { CodeBlock, ExplanationBox } from '@/components/CodeBlock';
import { List, ArrowLeft, ArrowRight, Play, Lock, Unlock, Sparkles, Eye, EyeOff, RotateCcw, CheckCircle2, XCircle, Lightbulb, Code, Zap, AlertTriangle, BookOpen } from 'lucide-react';
import { Quiz } from '@/components/Activity';

export const Arrays = () => {
  // Activity state for 5-click reveal
  const [userCode, setUserCode] = useState(`// To-Do List Manager
let todos = ["Learn HTML", "Learn CSS"];

// 1. Add "Learn JS" to the end of the array



// 2. Add "Learn React" to the BEGINNING of the array



// 3. Remove the last item and store it in a variable



// 4. Loop through the array and log each item with its index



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
      code.includes('push(') && 
      code.includes('unshift(') &&
      code.includes('pop()') &&
      (code.includes('for') || code.includes('forEach'));

    setResult({
      success: isValid,
      message: isValid 
        ? '🎉 Perfect! You\'ve successfully manipulated the array using push, unshift, and pop!' 
        : '❌ Not quite. Make sure to use push() for the end, unshift() for the beginning, and pop() to remove the last item!'
    });
  };

  const resetActivity = () => {
    setUserCode(`// To-Do List Manager
let todos = ["Learn HTML", "Learn CSS"];

// 1. Add "Learn JS" to the end of the array



// 2. Add "Learn React" to the BEGINNING of the array



// 3. Remove the last item and store it in a variable



// 4. Loop through the array and log each item with its index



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
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
          <List className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Arrays</h1>
          <p className="text-slate-400">Ordered collections of values</p>
        </div>
      </div>

      {/* What are Arrays */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">1</div>
          <h2 className="text-xl font-bold text-white">What are Arrays?</h2>
        </div>
        
        <p className="text-slate-300 mb-4 leading-relaxed">
          If you need to store a list of items (like user names, shopping cart items, or quiz scores), 
          you use an <strong className="text-white">Array</strong>. Arrays are ordered, zero-indexed lists of data.
        </p>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-6">
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-pink-400" />
            Visualizing an Array
          </h3>
          <div className="flex items-center gap-1 mb-2">
            <div className="text-center w-1/4">
              <div className="bg-slate-800 text-slate-500 text-xs px-2 py-1 rounded-t">Index 0</div>
              <div className="bg-pink-500/20 text-pink-300 text-sm px-2 py-3 rounded-b font-mono">Apple</div>
            </div>
            <div className="text-center w-1/4">
              <div className="bg-slate-800 text-slate-500 text-xs px-2 py-1 rounded-t">Index 1</div>
              <div className="bg-pink-500/20 text-pink-300 text-sm px-2 py-3 rounded-b font-mono">Orange</div>
            </div>
            <div className="text-center w-1/4">
              <div className="bg-slate-800 text-slate-500 text-xs px-2 py-1 rounded-t">Index 2</div>
              <div className="bg-pink-500/20 text-pink-300 text-sm px-2 py-3 rounded-b font-mono">Plum</div>
            </div>
            <div className="text-center w-1/4">
              <div className="bg-slate-800 text-slate-500 text-xs px-2 py-1 rounded-t">Index 3</div>
              <div className="bg-slate-800/50 text-slate-600 text-sm px-2 py-3 rounded-b border border-dashed border-slate-700">Empty</div>
            </div>
          </div>
          <p className="text-xs text-slate-500 text-center">Arrays always start counting at 0, not 1!</p>
        </div>

        <CodeBlock
          filename="arrays-intro.js"
          code={`// Creating an empty array
let arr = [];

// Array with initial elements (Array Literal)
let fruits = ["Apple", "Orange", "Plum"];

// Accessing elements by index
console.log(fruits[0]);  // Apple (First element)
console.log(fruits[1]);  // Orange
console.log(fruits[2]);  // Plum

// Get the total count of elements
console.log(fruits.length);  // 3

// Accessing a non-existent index
console.log(fruits[99]); // undefined (safe, no error!)`}
          highlightLines={[7, 8, 9, 12, 16]}
          explanations={{
            7: 'First element is at index 0',
            8: 'Second element is at index 1',
            9: 'Third element is at index 2',
            12: 'length property gives the total number of items',
            16: 'Asking for an index that doesn\'t exist just returns undefined'
          }}
        />
      </section>

      <div className="section-divider" />

      {/* Modifying Arrays */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">2</div>
          <h2 className="text-xl font-bold text-white">Modifying Arrays</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Arrays are <strong className="text-white">mutable</strong>, meaning you can change their contents after creation.
        </p>

        <CodeBlock
          filename="modifying-arrays.js"
          code={`let fruits = ["Apple", "Orange", "Plum"];

// Replace an element by index
fruits[1] = 'Banana';  
console.log(fruits);  // ["Apple", "Banana", "Plum"]

// Add a new element at the NEXT available index
fruits[3] = 'Lemon';  
console.log(fruits);  // ["Apple", "Banana", "Plum", "Lemon"]

// ⚠️ BAD PRACTICE: Skipping indices creates "holes" (sparse arrays)
fruits[10] = 'Mango';  
console.log(fruits.length);  // 11 (length is max index + 1)
console.log(fruits[5]);      // undefined (empty slot)`}
        />

        <ExplanationBox type="warning" title="Avoid Sparse Arrays">
          Don&apos;t assign values to random indices (like <code>arr[10] = &apos;Mango&apos;</code> when the array only has 4 items). 
          It creates &quot;holes&quot; that break array methods like <code>map</code> and <code>forEach</code>. 
          Always use <code>push()</code> to add items!
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Array Methods */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">3</div>
          <h2 className="text-xl font-bold text-white">Adding &amp; Removing: push, pop, shift, unshift</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          These 4 methods are the standard way to add or remove items from the edges of an array.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <ArrowRight className="w-4 h-4 text-green-400" />
              End of Array (Fast)
            </h3>
            <CodeBlock
              code={`let fruits = ["Apple", "Orange"];

// push - add to end
fruits.push("Banana");
console.log(fruits);  
// ["Apple", "Orange", "Banana"]

// pop - remove from end & return it
let removed = fruits.pop();
console.log(removed); // "Banana"
console.log(fruits);  // ["Apple", "Orange"]`}
              showLineNumbers={false}
            />
          </div>

          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <ArrowLeft className="w-4 h-4 text-blue-400" />
              Beginning of Array (Slower)
            </h3>
            <CodeBlock
              code={`let fruits = ["Orange", "Pear"];

// unshift - add to beginning
fruits.unshift("Banana");
console.log(fruits);  
// ["Banana", "Orange", "Pear"]

// shift - remove from beginning & return it
let removed = fruits.shift();
console.log(removed); // "Banana"
console.log(fruits);  // ["Orange", "Pear"]`}
              showLineNumbers={false}
            />
          </div>
        </div>

        <ExplanationBox type="tip" title="Why is beginning slower?">
          When you add/remove from the beginning (<code>shift/unshift</code>), JavaScript has to re-index 
          <strong>every single element</strong> in the array (e.g., element at index 1 becomes 0, 2 becomes 1, etc.). 
          Adding to the end (<code>push/pop</code>) doesn&apos;t require re-indexing!
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Splice vs Slice */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">4</div>
          <h2 className="text-xl font-bold text-white">Splice vs Slice (Crucial Difference)</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              splice() - Mutates Original
            </h3>
            <p className="text-xs text-slate-400 mb-2">Used to insert, remove, or replace elements IN PLACE.</p>
            <CodeBlock
              code={`let arr = ["I", "study", "JS", "!"];

// Remove 2 elements starting at index 2
let removed = arr.splice(2, 2);
console.log(removed); // ["JS", "!"]
console.log(arr);     // ["I", "study"] (Changed!)

// Insert at index 2 without removing
arr.splice(2, 0, "React", "Node");
console.log(arr); 
// ["I", "study", "React", "Node"]`}
              showLineNumbers={false}
              highlightLines={[4, 5, 10]}
            />
          </div>

          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-green-400 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              slice() - Returns New Copy
            </h3>
            <p className="text-xs text-slate-400 mb-2">Used to copy a portion of the array. Original stays safe.</p>
            <CodeBlock
              code={`let arr = ["I", "study", "JS", "!"];

// Copy elements from index 1 to 3 (excludes 3)
let copied = arr.slice(1, 3);
console.log(copied); // ["study", "JS"]
console.log(arr);     // ["I", "study", "JS", "!"] (Safe!)

// Copy to the end
let end = arr.slice(2);
console.log(end); // ["JS", "!"]`}
              showLineNumbers={false}
              highlightLines={[4, 5]}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Looping Arrays */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">5</div>
          <h2 className="text-xl font-bold text-white">Looping Through Arrays</h2>
        </div>
        
        <div className="space-y-4">
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-green-400 mb-3">for...of (Recommended for Values)</h3>
            <CodeBlock
              code={`let fruits = ["Apple", "Orange", "Plum"];

// Clean, modern syntax to get values
for (let fruit of fruits) {
  console.log(fruit);
}`}
              showLineNumbers={false}
            />
          </div>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-blue-400 mb-3">forEach Method (When you need the index)</h3>
            <CodeBlock
              code={`let fruits = ["Apple", "Orange", "Plum"];

// Pass a function to run on each item
fruits.forEach((fruit, index) => {
  console.log(index + ': ' + fruit);
});
// 0: Apple
// 1: Orange
// 2: Plum`}
              showLineNumbers={false}
            />
          </div>

          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 opacity-70">
            <h3 className="font-semibold text-slate-300 mb-3">Classic for loop (When you need to break early)</h3>
            <CodeBlock
              code={`let fruits = ["Apple", "Orange", "Plum"];

for (let i = 0; i < fruits.length; i++) {
  if (fruits[i] === "Orange") break; // Can break early!
  console.log(fruits[i]);
}`}
              showLineNumbers={false}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* PRACTICE ACTIVITY with 5-Click Hidden Solution */}
      <div className="mt-8 p-6 bg-gradient-to-br from-slate-900/80 to-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Play className="w-5 h-5 text-pink-400" />
              Practice Activity: To-Do List Manager
            </h3>
            <p className="text-slate-400 text-sm mt-1">Use array methods to manipulate a task list</p>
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
                    className="text-pink-500/50 transition-all duration-300" />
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
            <li>Use <code className="text-yellow-400">push()</code> to add &quot;Learn JS&quot; to the end.</li>
            <li>Use <code className="text-yellow-400">unshift()</code> to add &quot;Learn React&quot; to the beginning.</li>
            <li>Use <code className="text-yellow-400">pop()</code> to remove the last item and save it to a variable.</li>
            <li>Loop through the array using <code className="text-yellow-400">forEach</code> or <code className="text-yellow-400">for...of</code> and log each item.</li>
          </ol>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Code className="w-4 h-4 text-pink-400" />
              Your JavaScript Code:
            </label>
            <button onClick={resetActivity} className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1">
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
          <textarea
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            className="w-full h-72 p-4 bg-[#0d1117] text-slate-300 font-mono text-sm rounded-xl border border-slate-700 focus:border-pink-500/50 focus:outline-none focus:ring-2 focus:ring-pink-500/20 resize-none transition-all"
            spellCheck={false}
          />
        </div>

        <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-xs font-semibold text-amber-400 mb-2">💡 Hints:</p>
          <ul className="space-y-1">
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              <code>push(&quot;Learn JS&quot;)</code> adds to the back. <code>unshift(&quot;Learn React&quot;)</code> adds to the front.
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              <code>pop()</code> returns the removed item, so store it: <code>let removedItem = todos.pop();</code>
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Use <code>todos.forEach((item) =&gt; console.log(item))</code> for the loop.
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
              <code className="text-sm text-green-300 font-mono">{`// To-Do List Manager
let todos = ["Learn HTML", "Learn CSS"];

// 1. Add "Learn JS" to the end of the array
todos.push("Learn JS");

// 2. Add "Learn React" to the BEGINNING of the array
todos.unshift("Learn React");

// 3. Remove the last item and store it in a variable
let removedTask = todos.pop();
console.log("Removed:", removedTask);

// 4. Loop through the array and log each item with its index
todos.forEach((task, index) => {
  console.log(index + ": " + task);
});`}</code>
            </pre>
            <p className="text-xs text-slate-500 mt-2">⚠️ Try to understand the solution before copying it!</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={checkSolution}
            className="flex-1 py-2.5 px-4 bg-pink-600 hover:bg-pink-500 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-pink-600/20"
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
      <div className="p-6 bg-gradient-to-br from-pink-500/5 to-rose-500/5 rounded-2xl border border-pink-500/20">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <List className="w-5 h-5 text-pink-400" />
          Quick Reference
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-green-400 font-mono text-sm">.push() / .pop()</code>
            <p className="text-xs text-slate-400 mt-2">Add/Remove from END (Fast)</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-blue-400 font-mono text-sm">.unshift() / .shift()</code>
            <p className="text-xs text-slate-400 mt-2">Add/Remove from START (Slow)</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">.splice() vs .slice()</code>
            <p className="text-xs text-slate-400 mt-2">Mutate vs Copy safely</p>
          </div>
        </div>
      </div>

      {/* Quiz */}
      <Quiz
        question="What does fruits.shift() do?"
        options={[
          'Adds an element to the beginning',
          'Removes and returns the first element',
          'Removes and returns the last element',
          'Returns the length of the array'
        ]}
        correctAnswer={1}
        explanation="shift() removes the first element from an array and returns that element. This changes the length of the array and renumbers all other elements. unshift() is the opposite (adds to the beginning)."
      />

      <Quiz
        question="What is the difference between slice() and splice()?"
        options={[
          "slice() modifies the original array, splice() creates a copy",
          "splice() modifies the original array, slice() creates a copy",
          "They do exactly the same thing",
          "slice() only works on strings, splice() only works on arrays"
        ]}
        correctAnswer={1}
        explanation="splice() is used to insert/delete elements IN the original array (it mutates). slice() extracts a portion of the array into a NEW array, leaving the original array completely unchanged."
      />
    </div>
  );
};

export default Arrays;