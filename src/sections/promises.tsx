import { useState, useCallback } from 'react';
import { CodeBlock, ExplanationBox } from '@/components/CodeBlock';
import { Workflow, Play, Lock, Unlock, Sparkles, Eye, EyeOff, RotateCcw as ResetIcon, CheckCircle2, XCircle, Lightbulb, Code, AlertTriangle, ArrowRight, Hourglass } from 'lucide-react';import { Quiz } from '@/components/Activity';

export const Promises = () => {
  const [userCode, setUserCode] = useState(`// Challenge: Simulate 3 API calls and run them in parallel
// 1. Create a function simulateApi(duration, data) that returns a new Promise
// 2. Inside the Promise, use setTimeout to resolve() the data after 'duration' ms
// 3. Create 3 calls: api1 (1000ms, "Users"), api2 (2000ms, "Posts"), api3 (500ms, "Comments")
// 4. Use Promise.all([...]) to wait for all of them
// 5. Log the combined results and the total time taken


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
      code.includes('new Promise') && 
      code.includes('Promise.all') &&
      code.includes('resolve') &&
      code.includes('setTimeout');

    setResult({
      success: isValid,
      message: isValid 
        ? '🎉 Perfect! You manually created Promises and executed them in parallel!' 
        : '❌ Not quite. Make sure to use `new Promise`, `resolve` inside a `setTimeout`, and `Promise.all`.'
    });
  };

  const resetActivity = () => {
    setUserCode(`// Challenge: Simulate 3 API calls and run them in parallel
// 1. Create a function simulateApi(duration, data) that returns a new Promise
// 2. Inside the Promise, use setTimeout to resolve() the data after 'duration' ms
// 3. Create 3 calls: api1 (1000ms, "Users"), api2 (2000ms, "Posts"), api3 (500ms, "Comments")
// 4. Use Promise.all([...]) to wait for all of them
// 5. Log the combined results and the total time taken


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
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center">
          <Workflow className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Promises</h1>
          <p className="text-slate-400">The engine underneath Async/Await</p>
        </div>
      </div>

      {/* The Problem */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">1</div>
          <h2 className="text-xl font-bold text-white">The Problem: Callback Hell</h2>
        </div>
        
        <p className="text-slate-300 mb-4 leading-relaxed">
          Before Promises, we used callbacks (functions passed as arguments to be called later). 
          If you needed to do Task A, then Task B, then Task C, you had to nest functions inside functions inside functions.
        </p>

        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 mb-4">
          <h3 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> The Pyramid of Doom
          </h3>
          <CodeBlock
            code={`getUser(id, function(user) {
  getPosts(user.id, function(posts) {
    getComments(posts[0].id, function(comments) {
      getLikes(comments[0].id, function(likes) {
        // 5 levels deep! Hard to read, impossible to debug.
        // If one fails, handling errors is a nightmare.
      });
    });
  });
});`}
            showLineNumbers={false}
          />
        </div>

        <p className="text-slate-300">
          A <strong className="text-indigo-400">Promise</strong> is an object that represents the <em>eventual completion or failure</em> of an asynchronous operation. 
          Instead of nesting, it allows us to <strong className="text-white">chain</strong> actions flatly: &quot;Do this, <strong>then</strong> do that.&quot;
        </p>
      </section>

      <div className="section-divider" />

      {/* The 3 States */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">2</div>
          <h2 className="text-xl font-bold text-white">The 3 States of a Promise</h2>
        </div>
        
        <p className="text-slate-300 mb-6">
          Think of a Promise like a food order at a restaurant. It can only be in one of three states:
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center mb-3">
              <Hourglass className="w-5 h-5 text-amber-400 animate-pulse" />
            </div>
            <h3 className="font-bold text-amber-400 mb-2">1. Pending</h3>
            <p className="text-xs text-slate-400">The default state. The kitchen is making your food. You are waiting.</p>
          </div>
          <div className="bg-slate-900/50 border border-green-500/30 rounded-xl p-5">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
            </div>
            <h3 className="font-bold text-green-400 mb-2">2. Fulfilled</h3>
            <p className="text-xs text-slate-400">Success! The food is ready. You call <code>.then()</code> to eat it.</p>
          </div>
          <div className="bg-slate-900/50 border border-red-500/30 rounded-xl p-5">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center mb-3">
              <XCircle className="w-5 h-5 text-red-400" />
            </div>
            <h3 className="font-bold text-red-400 mb-2">3. Rejected</h3>
            <p className="text-xs text-slate-400">Failure! They ran out of ingredients. You call <code>.catch()</code> to handle it.</p>
          </div>
        </div>

        <ExplanationBox type="info" title="Important Rule">
          A Promise is <strong>immutable</strong>. Once it goes from Pending → Fulfilled, or Pending → Rejected, it <strong>cannot change state again</strong>. 
          You cannot resolve a promise that has already been rejected.
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Consuming Promises */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">3</div>
          <h2 className="text-xl font-bold text-white">Consuming Promises (.then / .catch)</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Most of the time, you don&apos;t create Promises—you <strong>consume</strong> them (like with <code>fetch()</code>). 
          You attach <code>.then()</code> for success and <code>.catch()</code> for errors.
        </p>

        <div className="space-y-6">
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-green-400 mb-3">Sample 1: Basic Fetch Chain</h3>
            <CodeBlock
              filename="consuming.js"
              code={`fetch('https://jsonplaceholder.typicode.com/users/1')
  .then((response) => {
    // This runs if the network request succeeds
    console.log("Got response!");
    // MUST return the next promise if you want to chain further
    return response.json(); 
  })
  .then((user) => {
    // This runs after response.json() finishes
    console.log("User name:", user.name);
  })
  .catch((error) => {
    // This runs if ANY step in the chain throws an error
    console.error("Something went wrong:", error);
  });`}
              highlightLines={[2, 8, 12]}
              explanations={{
                2: 'The callback inside .then() receives the resolved value.',
                8: 'Because we returned response.json() (which is a Promise), we can chain another .then().',
                12: 'One single .catch() at the end catches errors from fetch() OR response.json().'
              }}
            />
          </div>

          <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-indigo-400 mb-3">Sample 2: Returning Data to the Outside World</h3>
            <p className="text-sm text-slate-400 mb-3">
              Because Promises are async, you can&apos;t just assign them to a variable. You must return the Promise itself and use <code>.then()</code> outside.
            </p>
            <CodeBlock
              filename="returning.js"
              code={`function getUser() {
  return fetch('...') // Return the promise!
    .then(res => res.json());
}

// ❌ WRONG: This will be a Promise object, not the data!
const data = getUser(); 
console.log(data); // Promise {<pending>}

// ✅ CORRECT: Wait for it to resolve
getUser().then((realData) => {
  console.log(realData); // The actual user object
});`}
              showLineNumbers={false}
              highlightLines={[10, 14]}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Creating Promises */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">4</div>
          <h2 className="text-xl font-bold text-white">Creating Promises (new Promise)</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Sometimes you need to wrap older, non-Promise code (like <code>setTimeout</code> or Node.js callbacks) into a Promise. 
          You do this using the <code className="text-indigo-400">new Promise</code> constructor.
        </p>

        <CodeBlock
          filename="creating.js"
          code={`// A custom delay function
function wait(ms) {
  return new Promise((resolve, reject) => {
    // If ms is invalid, we reject the promise immediately
    if (ms < 0) {
      reject(new Error("Time cannot be negative!"));
      return; // Stop execution
    }

    // Otherwise, start the timer
    setTimeout(() => {
      resolve("Waited " + ms + "ms!");
    }, ms);
  });
}

// Usage:
wait(2000)
  .then((message) => console.log(message)) // "Waited 2000ms!"
  .catch((err) => console.error(err));`}
          highlightLines={[3, 4, 5, 6, 7, 12, 13, 14]}
          explanations={{
            3: 'The constructor takes a function with two arguments: resolve (success) and reject (failure).',
            4: 'Call resolve(data) when the async task succeeds.',
            6: 'Call reject(error) when the async task fails.',
            12: 'Consuming it works exactly the same as fetch!'
          }}
        />

        <div className="mt-6 bg-fuchsia-500/10 border border-fuchsia-500/30 rounded-xl p-5">
          <h3 className="font-semibold text-fuchsia-400 mb-3">Sample 2: Random Success/Failure Generator</h3>
          <p className="text-sm text-slate-400 mb-3">Perfect for testing your <code>.catch()</code> blocks!</p>
          <CodeBlock
            code={`function randomApiCall() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() > 0.5;
      
      if (success) {
        resolve({ id: 1, data: "Here is your data!" });
      } else {
        reject(new Error("Network timeout"));
      }
    }, 1000);
  });
}

randomApiCall()
  .then(data => console.log("Success:", data))
  .catch(err => console.error("Failed:", err.message));`}
            showLineNumbers={false}
            highlightLines={[5, 6, 9, 10]}
          />
        </div>
      </section>

      <div className="section-divider" />

      {/* Promise.resolve and Promise.reject */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">5</div>
          <h2 className="text-xl font-bold text-white">Static Methods: resolve &amp; reject</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          If you already have a value and just need to return a Promise (e.g., to satisfy a function&apos;s contract), 
          you don&apos;t need <code>new Promise</code>. Use the shortcuts!
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-green-400 mb-3">Promise.resolve()</h3>
            <p className="text-xs text-slate-400 mb-3">Instantly creates a Fulfilled promise. Great for caching or fallbacks.</p>
            <CodeBlock
              code={`// Instantly fulfilled
const p = Promise.resolve("Hello!");

p.then(val => console.log(val));
// Output immediately: "Hello!"

// Real use-case: Cache pattern
function getUserCached(id) {
  if (cache[id]) {
    // Return a promise instantly instead of fetching again
    return Promise.resolve(cache[id]);
  }
  return fetch('/user/' + id).then(r => r.json());
}`}
              showLineNumbers={false}
              highlightLines={[2, 10]}
            />
          </div>

          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-red-400 mb-3">Promise.reject()</h3>
            <p className="text-xs text-slate-400 mb-3">Instantly creates a Rejected promise. Great for early exits in logic.</p>
            <CodeBlock
              code={`// Instantly rejected
const p = Promise.reject(new Error("No permissions!"));

p.catch(err => console.error(err.message));
// Output immediately: "No permissions!"

// Real use-case: Validation
function deleteUser(id) {
  if (!id) {
    // Fail fast, don't even try to fetch
    return Promise.reject(new Error("ID is required"));
  }
  return fetch('/delete/' + id);
}`}
              showLineNumbers={false}
              highlightLines={[2, 9]}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Promise.all */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">6</div>
          <h2 className="text-xl font-bold text-white">Promise.all (Run in Parallel)</h2>
        </div>
        
        <p className="text-slate-300 mb-6">
          If you have an array of Promises and need to wait for <strong>ALL</strong> of them to finish, use <code className="text-indigo-400">Promise.all()</code>. 
          It returns a single Promise that resolves to an array of the results.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-red-400 mb-3">❌ Sequential (Slow - 4s)</h3>
            <CodeBlock
              code={`// Waits 2s, THEN waits 2s
fetch('/users').then(res => res.json())
  .then(users => {
    fetch('/posts').then(res => res.json())
      .then(posts => {
        // Total time: ~4 seconds
      });
  });`}
              showLineNumbers={false}
            />
          </div>
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-green-400 mb-3">✅ Promise.all (Fast - 2s)</h3>
            <CodeBlock
              code={`// Start BOTH at the same time!
Promise.all([
  fetch('/users').then(r => r.json()),
  fetch('/posts').then(r => r.json())
])
.then(([users, posts]) => {
  // Total time: ~2 seconds (the slowest one)
});`}
              showLineNumbers={false}
              highlightLines={[2, 3, 4, 5, 6]}
            />
          </div>
        </div>

       <ExplanationBox type="warning" title="The &quot;Fail-Fast&quot; Rule">
          <code>Promise.all</code> is ruthless. If <strong>even one</strong> Promise in the array rejects, the <em>entire</em> <code>Promise.all</code> immediately rejects and jumps to <code>.catch()</code>. 
          You won&apos;t get the data from the successful ones.
        </ExplanationBox>

        <div className="mt-6 bg-slate-900/50 rounded-xl p-5 border border-slate-800">
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" /> Pro Tip: Promise.allSettled()
          </h3>
          <p className="text-sm text-slate-400 mb-3">
            If you want to wait for all Promises to finish, <strong>even if some fail</strong>, use <code>Promise.allSettled()</code>. 
            It never rejects; it just tells you the status of each one.
          </p>
          <CodeBlock
            code={`Promise.allSettled([
  fetch('/users'),
  fetch('/invalid-url'), // This will fail
  fetch('/posts')
])
.then((results) => {
  results.forEach((result) => {
    if (result.status === 'fulfilled') {
      console.log('Success:', result.value);
    } else {
      console.log('Failed:', result.reason);
    }
  });
});`}
            showLineNumbers={false}
            highlightLines={[8, 9, 10, 11]}
          />
        </div>
      </section>

      <div className="section-divider" />

      {/* PRACTICE ACTIVITY */}
      <div className="mt-8 p-6 bg-gradient-to-br from-slate-900/80 to-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Play className="w-5 h-5 text-indigo-400" />
              Practice Activity: Promise Simulator
            </h3>
            <p className="text-slate-400 text-sm mt-1">Manually create Promises and execute them in parallel</p>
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

        <div className="mb-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700/30">
          <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            Instructions:
          </h4>
          <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-400">
            <li>Create a function <code className="text-indigo-400">simulateApi(duration, name)</code> that returns <code className="text-yellow-400">new Promise</code>.</li>
            <li>Inside the Promise, use <code>setTimeout</code>. After <code>duration</code> ms, call <code>resolve()</code> with a string like <code>&quot;name loaded&quot;</code>.</li>
            <li>Create 3 variables calling your function with different times and names.</li>
            <li>Pass all 3 variables into <code className="text-green-400">Promise.all([ ... ])</code>.</li>
            <li>Log the time before <code>Promise.all</code> starts, and inside <code>.then()</code>, log the time again to prove they ran in parallel!</li>
          </ol>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Code className="w-4 h-4 text-indigo-400" />
              Your JavaScript Code:
            </label>
            <button onClick={resetActivity} className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1">
              <ResetIcon className="w-3 h-3" /> Reset
            </button>
          </div>
          <textarea
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            className="w-full h-64 p-4 bg-[#0d1117] text-slate-300 font-mono text-sm rounded-xl border border-slate-700 focus:border-indigo-500/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none transition-all"
            spellCheck={false}
          />
        </div>

        <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-xs font-semibold text-amber-400 mb-2">💡 Hints:</p>
          <ul className="space-y-1">
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              To get the current time in ms, use <code>Date.now()</code>.
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              <code>Promise.all</code> resolves with an array. You can destructure it: <code>{'.then(([res1, res2, res3]) => ...)'}</code>
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              If your 3 promises take 1000ms, 2000ms, and 500ms, the total time should be ~2000ms (the slowest one), NOT 3500ms!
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
              <code className="text-sm text-green-300 font-mono">{`function simulateApi(duration, name) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(name + " loaded");
    }, duration);
  });
}

const startTime = Date.now();
console.log("Starting parallel fetches...");

const api1 = simulateApi(1000, "Users");
const api2 = simulateApi(2000, "Posts");
const api3 = simulateApi(500, "Comments");

Promise.all([api1, api2, api3])
  .then(([res1, res2, res3]) => {
    const endTime = Date.now();
    console.log(res1); // "Users loaded"
    console.log(res2); // "Posts loaded"
    console.log(res3); // "Comments loaded"
    
    // Proves they ran in parallel (Total should be ~2000ms, not 3500ms)
    console.log("Total time: " + (endTime - startTime) + "ms");
  });`}
</code>
            </pre>
            <p className="text-xs text-slate-500 mt-2">⚠️ Try to understand the solution before copying it!</p>
          </div>
        </div>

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
      <div className="p-6 bg-gradient-to-br from-indigo-500/5 to-fuchsia-500/5 rounded-2xl border border-indigo-500/20">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <ArrowRight className="w-5 h-5 text-indigo-400" />
          Quick Reference
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-green-400 font-mono text-sm">.then(value =&gt; {'{}'})</code>
            <p className="text-xs text-slate-400 mt-2">Runs when the Promise resolves. Receives the resolved data.</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-red-400 font-mono text-sm">.catch(err =&gt; {'{}'})</code>
            <p className="text-xs text-slate-400 mt-2">Runs if the Promise rejects. Catches any errors in the chain.</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-indigo-400 font-mono text-sm">Promise.all([p1, p2])</code>
            <p className="text-xs text-slate-400 mt-2">Waits for ALL to resolve. Rejects immediately if ONE fails.</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-fuchsia-400 font-mono text-sm">Promise.allSettled([p1, p2])</code>
            <p className="text-xs text-slate-400 mt-2">Waits for ALL to finish. Never rejects, returns status of each.</p>
          </div>
        </div>
      </div>

      {/* Quiz */}
      <Quiz
        question="What are the three states of a JavaScript Promise?"
        options={[
          "Start, Middle, End",
          "Pending, Fulfilled, Rejected",
          "Waiting, Running, Stopped",
          "Open, Closed, Error"
        ]}
        correctAnswer={1}
        explanation="A Promise starts in the Pending state. If the async operation succeeds, it becomes Fulfilled. If it fails, it becomes Rejected. Once it leaves Pending, it can never change state again."
      />

      <Quiz
        question="What happens if ONE promise inside Promise.all() fails?"
        options={[
          "It ignores the failed one and returns the rest",
          "The entire Promise.all immediately rejects and jumps to .catch()",
          "It retries the failed promise automatically",
          "It returns undefined for the failed one"
        ]}
        correctAnswer={1}
        explanation="Promise.all has a 'fail-fast' behavior. If even a single promise rejects, the whole Promise.all rejects instantly. You won't get data from the successful ones. Use Promise.allSettled() if you need all results regardless of failures."
      />

      <Quiz
        question="Why do you return a value inside a .then() block?"
        options={[
          "To end the promise chain",
          "To make that value available in the NEXT .then() block in the chain",
          "To store the value in local storage",
          "Returning inside .then() is a syntax error"
        ]}
        correctAnswer={1}
        explanation="If you return a value (or a Promise) inside .then(), it automatically gets passed as the argument to the next .then() in the chain. If you forget to return it, the next .then() receives 'undefined'."
      />
      
      <Quiz
        question="What is the main difference between Promise.resolve(value) and new Promise((resolve) => resolve(value))?"
        options={[
          "Promise.resolve runs faster",
          "new Promise creates a microtask, Promise.resolve does not",
          "There is no difference, they do exactly the same thing",
          "Promise.resolve is only for strings"
        ]}
        correctAnswer={2}
        explanation="Functionally, they achieve the exact same result. Promise.resolve() is simply a shorter, cleaner shorthand syntax for creating an already-resolved promise without needing to write out the whole constructor function."
      />
    </div>
  );
};

export default Promises;