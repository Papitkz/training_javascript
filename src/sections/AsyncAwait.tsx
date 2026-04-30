import { useState, useCallback } from 'react';
import { CodeBlock, ExplanationBox } from '@/components/CodeBlock';
import { Clock, Play, Lock, Unlock, Sparkles, Eye, EyeOff, RotateCcw as ResetIcon, CheckCircle2, XCircle, Lightbulb, Code, Zap, ArrowRight, Timer, Loader2 } from 'lucide-react';
import { Quiz } from '@/components/Activity';

export const AsyncAwait = () => {
  const [userCode, setUserCode] = useState(`// Challenge: Fetch user and their posts in parallel
// Endpoint 1: fetch('https://jsonplaceholder.typicode.com/users/1')
// Endpoint 2: fetch('https://jsonplaceholder.typicode.com/posts?userId=1')

// 1. Wrap your code in an async function
// 2. Use Promise.all() to fetch both endpoints at the SAME time
// 3. Use await to extract the JSON from both responses
// 4. Wrap everything in try...catch to handle errors
// 5. Log the user's name and the title of the first post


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
      code.includes('async') && 
      code.includes('Promise.all') &&
      code.includes('await') &&
      code.includes('try') &&
      code.includes('catch');

    setResult({
      success: isValid,
      message: isValid 
        ? '🎉 Perfect! You successfully fetched data in parallel and handled errors like a pro!' 
        : '❌ Not quite. Make sure to use an async function, Promise.all, await, and a try...catch block.'
    });
  };

  const resetActivity = () => {
    setUserCode(`// Challenge: Fetch user and their posts in parallel
// Endpoint 1: fetch('https://jsonplaceholder.typicode.com/users/1')
// Endpoint 2: fetch('https://jsonplaceholder.typicode.com/posts?userId=1')

// 1. Wrap your code in an async function
// 2. Use Promise.all() to fetch both endpoints at the SAME time
// 3. Use await to extract the JSON from both responses
// 4. Wrap everything in try...catch to handle errors
// 5. Log the user's name and the title of the first post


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
          <Clock className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Async / Await</h1>
          <p className="text-slate-400">Pausing code without freezing the browser</p>
        </div>
      </div>

      {/* Why Async? */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">1</div>
          <h2 className="text-xl font-bold text-white">The Problem: Synchronous Blocking</h2>
        </div>
        
        <p className="text-slate-300 mb-4 leading-relaxed">
          JavaScript is <strong className="text-white">single-threaded</strong>. It can only execute one line of code at a time. 
          If you ask it to download a 100MB file, it will <strong className="text-red-400">freeze your entire UI</strong> until the download finishes. 
          Users hate that. We need a way to say, &quot;Start this slow task, but let me keep doing other things while I wait.&quot;
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
            <h3 className="font-semibold text-red-400 mb-2 text-sm">❌ Synchronous (Bad UX)</h3>
            <CodeBlock
              code={`console.log("1: Loading user...");
// Browser freezes here for 2 seconds!
const user = fetchUserFromServer(); 

console.log("2: User loaded!");
console.log("3: Rendering UI...");`}
              showLineNumbers={false}
              highlightLines={[3]}
            />
          </div>
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
            <h3 className="font-semibold text-green-400 mb-2 text-sm">✅ Asynchronous (Smooth UX)</h3>
            <CodeBlock
              code={`console.log("1: Loading user...");
// Starts task, immediately moves to next line!
fetchUserFromServerAsync().then(user => {
  console.log("2: User loaded!");
});

console.log("3: Rendering UI..."); // Runs instantly!`}
              showLineNumbers={false}
              highlightLines={[3, 4, 5]}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* The Evolution */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">2</div>
          <h2 className="text-xl font-bold text-white">The Evolution: From Callbacks to Async/Await</h2>
        </div>
        
        <p className="text-slate-300 mb-6">
          Handling async tasks has evolved. Understanding this evolution helps you appreciate why <code className="text-cyan-400">async/await</code> was created.
        </p>

        <div className="space-y-6">
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-slate-400 mb-3 flex items-center gap-2">
              <Timer className="w-4 h-4" /> Stage 1: Callbacks (The 90s)
            </h3>
            <p className="text-sm text-slate-500 mb-3">Pass a function to be executed later. Leads to &quot;Callback Hell&quot; (deep nesting).</p>
            <CodeBlock
              code={`fetchUser(id, function(user) {
  fetchPosts(user.id, function(posts) {
    fetchComments(posts[0].id, function(comments) {
      // So many closing brackets... hard to read!
    });
  });
});`}
              showLineNumbers={false}
            />
          </div>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-blue-400 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4" /> Stage 2: Promises with .then() (ES6)
            </h3>
            <p className="text-sm text-slate-400 mb-3">Flattens the pyramid using <code>.then()</code>. Better, but still reads backwards (top-to-bottom becomes left-to-right).</p>
            <CodeBlock
              code={`fetchUser(id)
  .then(user => {
    return fetchPosts(user.id);
  })
  .then(posts => {
    return fetchComments(posts[0].id);
  })
  .then(comments => {
    console.log(comments);
  })
  .catch(error => console.error(error));`}
              showLineNumbers={false}
              highlightLines={[2, 5, 8]}
            />
          </div>

          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-green-400 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Stage 3: Async / Await (Modern)
            </h3>
            <p className="text-sm text-slate-400 mb-3">Syntactic sugar over Promises. Code reads <strong>top-to-bottom</strong> like normal synchronous code, but behaves asynchronously.</p>
            <CodeBlock
              code={`try {
  const user = await fetchUser(id);
  const posts = await fetchPosts(user.id);
  const comments = await fetchComments(posts[0].id);
  
  console.log(comments); // So clean!
} catch (error) {
  console.error(error);
}`}
              showLineNumbers={false}
              highlightLines={[2, 3, 4]}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* How Async/Await Works */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">3</div>
          <h2 className="text-xl font-bold text-white">How Async / Await Works</h2>
        </div>
        
        <div className="space-y-6">
          <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-cyan-400 mb-3 flex items-center gap-2">
              <Code className="w-4 h-4" /> The `async` Keyword
            </h3>
            <p className="text-sm text-slate-400 mb-3">
              Putting <code className="text-cyan-400">async</code> in front of a function does two things:
              <br />1. It allows you to use <code>await</code> inside it.
              <br />2. It automatically forces the function to return a <strong>Promise</strong>, even if you return a normal string or number.
            </p>
            <CodeBlock
              filename="async-basics.js"
              code={`// Without async, this returns a string
function normalFunc() {
  return "Hello";
}

// With async, this returns a PROMISE that resolves to "Hello"
async function asyncFunc() {
  return "Hello";
}

asyncFunc().then(result => console.log(result)); // "Hello"`}
              highlightLines={[8, 9, 10, 12]}
            />
          </div>

          <div className="bg-violet-500/10 border border-violet-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-violet-400 mb-3 flex items-center gap-2">
              <Loader2 className="w-4 h-4" /> The `await` Keyword (The Pause Button)
            </h3>
            <p className="text-sm text-slate-400 mb-3">
              <code className="text-violet-400">await</code> can ONLY be used inside an <code>async</code> function. 
              It tells JavaScript: &quot;Pause executing this specific function right here until this Promise resolves. 
              Meanwhile, go do other things in the rest of the app.&quot;
            </p>
            <CodeBlock
              filename="await-basics.js"
              code={`async function getUserData() {
  console.log("Starting fetch...");
  
  // JS pauses THIS function here, but the browser stays responsive!
  const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
  
  // Code below ONLY runs after the fetch finishes
  const user = await response.json(); 
  console.log("Finished! User is:", user.name);
}

getUserData();
console.log("I run immediately, I don't wait for the fetch!");`}
              highlightLines={[5, 8, 12]}
              explanations={{
                5: 'JS pauses this function. The browser can still handle clicks, scrolls, etc.',
                8: 'We await the conversion to JSON as well, because .json() is also a Promise!',
                12: 'This proves the rest of your app is not blocked by the async function.'
              }}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Error Handling */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">4</div>
          <h2 className="text-xl font-bold text-white">Error Handling: try...catch</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          With <code>.then()</code>, you just add <code>.catch()</code> at the end. With <code>async/await</code>, 
          you must wrap your code in a <code className="text-yellow-400">try...catch</code> block. 
          If <code>await</code> fails (e.g., network drops, 404 error), it immediately jumps to the <code>catch</code> block.
        </p>

        <div className="space-y-6">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-red-400 mb-3">Sample 1: Handling a Failed Request</h3>
            <CodeBlock
              filename="try-catch.js"
              code={`async function fetchUser() {
  try {
    // This URL doesn't exist (404 Error)
    const response = await fetch('https://api.example.com/invalid-endpoint');
    
    if (!response.ok) {
      // fetch doesn't throw on 404/500, so we manually throw!
      throw new Error("HTTP Error: " + response.status);
    }
    
    const data = await response.json();
    return data;
    
  } catch (error) {
    // Any error in try block jumps directly here
    console.error("Failed to fetch user:", error.message);
    return null; // Return fallback data
  }
}`}
              highlightLines={[4, 7, 8, 13, 14, 15]}
              explanations={{
                4: 'We try to execute the code that might fail.',
                7: 'IMPORTANT: fetch() only fails on network errors. 404/500 are considered "successful" requests, so we must manually throw.',
                13: 'If fetch fails OR if we manually throw, execution skips the rest of try.',
                14: 'We catch the error and handle it gracefully so the app doesn\'t crash.'
              }}
            />
          </div>

          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">Sample 2: The Real-World Loading Pattern</h3>
            <p className="text-sm text-slate-400 mb-3">
              In frameworks like React, you almost always pair async/await with loading states.
            </p>
            <CodeBlock
              filename="react-pattern.js"
              code={`const [data, setData] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

async function loadData() {
  setLoading(true);   // 1. Show spinner
  setError(null);     // 2. Clear old errors
  
  try {
    const res = await fetch('/api/data');
    const json = await res.json();
    setData(json);    // 3. Update UI with data
  } catch (err) {
    setError(err);    // 4. Show error message to user
  } finally {
    setLoading(false);// 5. ALWAYS hide spinner, whether it failed or not!
  }
}`}
              highlightLines={[8, 9, 11, 15, 16, 17]}
              explanations={{
                8: 'Start loading state BEFORE the await.',
                11: 'If successful, update state.',
                15: 'finally block runs no matter what. Perfect place to turn off loading spinners!',
              }}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Sequential vs Parallel */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">5</div>
          <h2 className="text-xl font-bold text-white">Performance: Sequential vs. Parallel</h2>
        </div>
        
        <p className="text-slate-300 mb-6">
          This is the most common mistake beginners make. If Task A and Task B are <strong>independent</strong> (B doesn&apos;t need A&apos;s data), 
          don&apos;t make them wait for each other!
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-red-400 mb-3">❌ Sequential (Slow)</h3>
            <p className="text-xs text-slate-400 mb-3">If each API takes 2 seconds, this takes <strong>4 seconds</strong> total.</p>
            <CodeBlock
              code={`async function getDataSlow() {
  // Waits for user to finish...
  const user = await fetchUser(); 
  
  // ...THEN starts fetching posts
  const posts = await fetchPosts(); 
  
  return { user, posts };
}`}
              showLineNumbers={false}
              highlightLines={[3, 6]}
            />
          </div>
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-green-400 mb-3">✅ Parallel with Promise.all (Fast)</h3>
            <p className="text-xs text-slate-400 mb-3">If each API takes 2 seconds, this takes <strong>2 seconds</strong> total!</p>
            <CodeBlock
              code={`async function getDataFast() {
  // Start BOTH at the exact same time!
  const results = await Promise.all([
    fetchUser(),
    fetchPosts()
  ]);
  
  // Destructure the array of results
  const [user, posts] = results;
  return { user, posts };
}`}
              showLineNumbers={false}
              highlightLines={[3, 4, 5, 8]}
            />
          </div>
        </div>

        <ExplanationBox type="warning" title="The Catch with Promise.all">
          <code>Promise.all</code> is &quot;all or nothing.&quot; If <strong>even one</strong> request fails, the entire <code>Promise.all</code> throws an error 
          and goes to your <code>catch</code> block. If you want it to succeed even if one fails, use <code className="text-yellow-400">Promise.allSettled()</code> instead.
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* PRACTICE ACTIVITY */}
      <div className="mt-8 p-6 bg-gradient-to-br from-slate-900/80 to-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Play className="w-5 h-5 text-cyan-400" />
              Practice Activity: Parallel Data Fetching
            </h3>
            <p className="text-slate-400 text-sm mt-1">Use Promise.all and try/catch to fetch related data simultaneously</p>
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

        <div className="mb-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700/30">
          <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            Instructions:
          </h4>
          <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-400">
            <li>Create an <code className="text-cyan-400">async function</code> named <code>fetchDashboardData</code>.</li>
            <li>Wrap your logic in a <code className="text-yellow-400">try...catch</code> block.</li>
            <li>Inside <code>try</code>, use <code className="text-green-400">Promise.all([ ... ])</code> to fetch both URLs at the same time.</li>
            <li>Use <code className="text-violet-400">await</code> to extract the JSON from both responses.</li>
            <li>Log the user&apos;s name and the first post&apos;s title.</li>
          </ol>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Code className="w-4 h-4 text-cyan-400" />
              Your JavaScript Code:
            </label>
            <button onClick={resetActivity} className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1">
              <ResetIcon className="w-3 h-3" /> Reset
            </button>
          </div>
          <textarea
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            className="w-full h-64 p-4 bg-[#0d1117] text-slate-300 font-mono text-sm rounded-xl border border-slate-700 focus:border-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 resize-none transition-all"
            spellCheck={false}
          />
        </div>

        <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-xs font-semibold text-amber-400 mb-2">💡 Hints:</p>
          <ul className="space-y-1">
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Remember to store both <code>fetch()</code> calls inside the array passed to <code>Promise.all</code>.
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              <code>Promise.all</code> returns an array. You can destructure it: <code>{'const [userRes, postsRes] = await Promise.all([...])'}</code>
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Don&apos;t forget to call <code>.json()</code> on BOTH responses, and both need an <code>await</code>!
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
              <code className="text-sm text-green-300 font-mono">{`async function fetchDashboardData() {
  try {
    // Fetch both in parallel
    const [userRes, postsRes] = await Promise.all([
      fetch('https://jsonplaceholder.typicode.com/users/1'),
      fetch('https://jsonplaceholder.typicode.com/posts?userId=1')
    ]);

    // Extract JSON from both
    const user = await userRes.json();
    const posts = await postsRes.json();

    console.log("User:", user.name);
    console.log("First Post Title:", posts[0].title);

  } catch (error) {
    console.error("Failed to load dashboard data:", error);
  }
}

fetchDashboardData();`}
</code>
            </pre>
            <p className="text-xs text-slate-500 mt-2">⚠️ Try to understand the solution before copying it!</p>
          </div>
        </div>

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
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-cyan-400 font-mono text-sm">async function name() {'{}'}</code>
            <p className="text-xs text-slate-400 mt-2">Wraps a function to allow <code>await</code> inside. Always returns a Promise.</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-violet-400 font-mono text-sm">let data = await promise</code>
            <p className="text-xs text-slate-400 mt-2">Pauses the function until the promise resolves. Returns the resolved value.</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">try {'{'} {'}'} catch (e) {'{}'}</code>
            <p className="text-xs text-slate-400 mt-2">Replaces <code>.catch()</code>. Catches errors thrown by failed <code>await</code> calls.</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-green-400 font-mono text-sm">await Promise.all([p1, p2])</code>
            <p className="text-xs text-slate-400 mt-2">Runs multiple promises simultaneously. Fails if ANY promise fails.</p>
          </div>
        </div>
      </div>

      {/* Quiz */}
      <Quiz
        question="What does the 'async' keyword do when placed in front of a function?"
        options={[
          "It makes the function run faster on a separate CPU core",
          "It forces the function to return a Promise",
          "It makes all variables inside the function global",
          "It stops the function from executing until called twice"
        ]}
        correctAnswer={1}
        explanation="Even if you return a normal string or number inside an async function, JavaScript automatically wraps it in a Promise. This is what allows you to use 'await' inside it."
      />

      <Quiz
        question="What happens to the rest of your application while an 'await' is pausing a function?"
        options={[
          "The whole browser freezes until the await finishes",
          "The application crashes",
          "Nothing, the rest of the app keeps running normally",
          "It skips the await and moves to the next line immediately"
        ]}
        correctAnswer={2}
        explanation="This is the magic of async/await! It ONLY pauses that specific function's execution. The JavaScript event loop is free to handle UI clicks, scrolls, and run other code while waiting for the network request."
      />

      <Quiz
        question="You need to fetch a user's profile AND their friend list. The friend list API does NOT need the profile data. How should you fetch them?"
        options={[
          "Await the profile, then await the friend list",
          "Use Promise.all to fetch both at the exact same time",
          "Use a for loop to fetch them交替",
          "You cannot fetch two things at once in JavaScript"
        ]}
        correctAnswer={1}
        explanation="Because the two requests are independent, fetching them sequentially is a waste of time. Promise.all starts both network requests simultaneously, cutting the wait time in half!"
      />

      <Quiz
        question="Why do we wrap async/await code in a 'try...catch' block?"
        options={[
          "To make the code run slower so we can see what's happening",
          "Because 'await' automatically throws an error if the Promise fails, and we need to catch it to prevent the app from crashing",
          "To convert the Promise back into a callback",
          "It is optional syntax that just makes the code look cleaner"
        ]}
        correctAnswer={1}
        explanation="If an awaited promise rejects (e.g., network error, 404), it throws an exception. Without try...catch, this error will bubble up and potentially crash your application. try...catch gracefully handles the error."
      />
    </div>
  );
};

export default AsyncAwait;