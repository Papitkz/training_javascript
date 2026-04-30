import { useState, useCallback } from 'react';
import { CodeBlock, ExplanationBox } from '@/components/CodeBlock';
import { GitBranch, Play, Lock, Unlock, Sparkles, Eye, EyeOff, RotateCcw, CheckCircle2, XCircle, Lightbulb, Code, ArrowRight } from 'lucide-react';
import { Quiz } from '@/components/Activity';

export const Conditionals = () => {
  // Activity state for 5-click reveal
  const [userCode, setUserCode] = useState(`// Event Access Checker
let age = 20;
let hasTicket = true;
let isVip = false;

// 1. Check if age is 18 or older
// If not, log "Access denied: Too young"



// 2. If old enough, check if they have a ticket
// If no ticket, log "Access denied: No ticket"



// 3. If they have a ticket, check if they are VIP
// Use ternary operator for the final message:
// "Welcome VIP!" if isVip is true, otherwise "Welcome!"



// 4. Bonus: Use the && operator to log "Free drink included!"
// ONLY if they are VIP (in one line of code)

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
      code.includes('if') && 
      code.includes('else') &&
      code.includes('console.log') &&
      (code.includes('?') || code.includes('&&'));

    setResult({
      success: isValid,
      message: isValid 
        ? '🎉 Perfect! You\'ve successfully used if/else, ternary, and short-circuiting!' 
        : '❌ Not quite. Make sure to use if/else for checks, ? for VIP, and && for the bonus!'
    });
  };

  const resetActivity = () => {
    setUserCode(`// Event Access Checker
let age = 20;
let hasTicket = true;
let isVip = false;

// 1. Check if age is 18 or older
// If not, log "Access denied: Too young"



// 2. If old enough, check if they have a ticket
// If no ticket, log "Access denied: No ticket"



// 3. If they have a ticket, check if they are VIP
// Use ternary operator for the final message:
// "Welcome VIP!" if isVip is true, otherwise "Welcome!"



// 4. Bonus: Use the && operator to log "Free drink included!"
// ONLY if they are VIP (in one line of code)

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
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
          <GitBranch className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Conditional Branching</h1>
          <p className="text-slate-400">Making decisions with if, else, and the ternary operator</p>
        </div>
      </div>

      {/* The if Statement */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">1</div>
          <h2 className="text-xl font-bold text-white">The if Statement</h2>
        </div>
        
        <p className="text-slate-300 mb-4 leading-relaxed">
          Sometimes, we need to perform different actions based on different conditions. 
          The <code className="text-yellow-400">if</code> statement evaluates a condition in parentheses 
          and, if the result is <code className="text-yellow-400">true</code>, executes a block of code.
        </p>

        <CodeBlock
          filename="if-statement.js"
          code={`// Basic if statement
let year = 2015;

if (year == 2015) {
  console.log('You guessed it right!');
}

// The condition can be ANY expression that evaluates to a boolean
let isRaining = true;
if (isRaining) {
  console.log('Take an umbrella!');
}

// Comparison operators are commonly used
let temperature = 35;
if (temperature > 30) {
  console.log("It's really hot outside.");
}`}
          highlightLines={[4, 5, 6, 10, 11, 12, 17, 18, 19]}
          explanations={{
            4: 'The condition in parentheses is evaluated',
            5: 'If the condition is true, this block runs',
            10: 'Variables holding booleans work perfectly as conditions',
            17: 'Comparison operators (>, <, ===) return true or false'
          }}
        />

        <ExplanationBox type="info" title="Condition Truthiness">
          The condition inside if() doesn't have to be strictly true/false. It will be converted to boolean:
          <ul className="list-disc list-inside mt-2 text-sm space-y-1">
            <li><strong>Falsy (becomes false):</strong> <code className="text-yellow-400">0, "", null, undefined, NaN, false</code></li>
            <li><strong>Truthy (becomes true):</strong> Everything else (including <code className="text-yellow-400">"0", [], {}</code>)</li>
          </ul>
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* The else Clause */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">2</div>
          <h2 className="text-xl font-bold text-white">The else Clause</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          The if statement may contain an optional <code className="text-yellow-400">else</code> block. 
          It executes when the condition is falsy.
        </p>

        <CodeBlock
          filename="if-else.js"
          code={`let year = 2014;

if (year == 2015) {
  console.log('You guessed it right!');
} else {
  console.log('How can you be so wrong?'); 
}

// Output: How can you be so wrong?`}
          highlightLines={[4, 5, 6, 7]}
          explanations={{
            4: 'Check if year equals 2015',
            5: 'Execute this block ONLY if condition is true',
            6: 'else block runs if the condition is false',
            7: 'Since year is 2014, this line executes'
          }}
        />

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
          <h3 className="font-semibold text-white mb-3">Visual Flow</h3>
          <div className="flex flex-col items-center space-y-2 text-sm">
            <div className="bg-blue-500/20 border border-blue-500/40 rounded-lg px-4 py-2 text-blue-300">
              Check Condition
            </div>
            <div className="text-slate-500">↓</div>
            <div className="flex gap-8">
              <div className="text-center">
                <div className="text-green-400 mb-1">true</div>
                <div className="text-slate-500">↓</div>
                <div className="bg-green-500/20 border border-green-500/40 rounded-lg px-4 py-2 text-green-300">
                  if block
                </div>
              </div>
              <div className="text-center">
                <div className="text-red-400 mb-1">false</div>
                <div className="text-slate-500">↓</div>
                <div className="bg-red-500/20 border border-red-500/40 rounded-lg px-4 py-2 text-red-300">
                  else block
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* else if */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">3</div>
          <h2 className="text-xl font-bold text-white">Several Conditions: else if</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Sometimes, we'd like to test several variants of a condition. 
          The <code className="text-yellow-400">else if</code> clause lets us chain multiple conditions together.
        </p>

        <CodeBlock
          filename="else-if.js"
          code={`let year = 2015;

if (year < 2015) {
  console.log('Too early...');
} else if (year > 2015) {
  console.log('Too late');
} else {
  console.log('Exactly!');
}

// Output: Exactly!`}
          highlightLines={[3, 5, 7]}
          explanations={{
            3: 'First condition checked',
            5: 'Checked ONLY if the first condition was false',
            7: 'else catches all remaining cases'
          }}
        />

        <CodeBlock
          filename="time-of-day.js"
          code={`// Real-world example: Time of day greeting
let hour = 14; // 2:00 PM

if (hour < 12) {
  console.log('Good Morning!');
} else if (hour < 17) {
  console.log('Good Afternoon!');
} else if (hour < 21) {
  console.log('Good Evening!');
} else {
  console.log('Good Night!');
}

// Output: Good Afternoon!`}
          highlightLines={[4, 6, 8, 10]}
          explanations={{
            4: 'Before 12 PM is morning',
            6: '12 PM to 5 PM is afternoon',
            8: '5 PM to 9 PM is evening',
            10: '9 PM onwards is night'
          }}
        />

        <ExplanationBox type="tip" title="Execution Flow">
          JavaScript checks conditions from top to bottom. <strong className="text-white">Only the first matching block executes!</strong> 
          Even if multiple conditions are technically true, the rest are skipped.
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Conditional Operator */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">4</div>
          <h2 className="text-xl font-bold text-white">Conditional Operator '?' (Ternary)</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          The "ternary" operator lets you assign a variable or return a value based on a condition in a short, single line.
        </p>

        <CodeBlock
          filename="ternary-operator.js"
          code={`// Syntax: condition ? valueIfTrue : valueIfFalse

let age = 20;
let accessAllowed = age > 18 ? 'Yes' : 'No';

console.log(accessAllowed);  // "Yes"

// Shorthand for if/else when assigning values
let score = 75;
let grade = score >= 60 ? 'Pass' : 'Fail';

console.log(grade);  // "Pass"`}
          highlightLines={[4, 9]}
          explanations={{
            4: 'If age > 18 is true, returns "Yes". Otherwise "No".',
            9: 'Perfect for quick variable assignments based on logic'
          }}
        />

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
          <h3 className="font-semibold text-white mb-3">Chaining Ternaries (Use with Caution)</h3>
          <p className="text-sm text-slate-400 mb-3">
            You can chain ternary operators for multiple conditions, but it can get hard to read:
          </p>
          <CodeBlock
            code={`let age = 15;

let message = (age < 3) ? 'Hi, baby!' :
              (age < 18) ? 'Hello!' :
              (age < 100) ? 'Greetings!' :
              'What an unusual age!';

console.log(message);  // "Hello!"`}
            showLineNumbers={false}
          />
        </div>

        <ExplanationBox type="warning" title="Avoid Nested Ternaries">
          While chaining is okay for simple mappings, deeply nesting ternaries makes code unreadable.
          <div className="grid md:grid-cols-2 gap-4 mt-3">
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
              <p className="text-xs font-semibold text-red-400 mb-1">❌ Bad (Nested)</p>
              <code className="text-xs text-slate-400 block">{'let x = a ? b ? c : d : e;'}</code>
            </div>
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
              <p className="text-xs font-semibold text-green-400 mb-1">✅ Good (if/else)</p>
              <code className="text-xs text-slate-400 block">{'if (a) { if(b) ... }'}</code>
            </div>
          </div>
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Logical Operators as Conditionals */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">5</div>
          <h2 className="text-xl font-bold text-white">Logical Operators as Conditionals</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          In modern JavaScript, <code className="text-yellow-400">&&</code> and <code className="text-yellow-400">||</code> are often used 
          as shorthand for simple if/else statements.
        </p>

        <div className="space-y-4">
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">Using && for "If true, do this"</h3>
            <p className="text-sm text-slate-400 mb-3">
              If the left side is true, it executes the right side.
            </p>
            <CodeBlock
              code={`let isLoggedIn = true;

// Traditional if statement
if (isLoggedIn) {
  console.log('Welcome back!');
}

// Modern shorthand using &&
isLoggedIn && console.log('Welcome back!');

// Practical example: React-style rendering
let user = { name: 'Alice' };
user && console.log('Hello, ' + user.name);`}
              showLineNumbers={false}
              highlightLines={[7, 10]}
            />
          </div>

          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">Using || for "Default Values"</h3>
            <p className="text-sm text-slate-400 mb-3">
              If the left side is falsy, it falls back to the right side.
            </p>
            <CodeBlock
              code={`let username = '';

// Traditional if/else
let displayName;
if (username) {
  displayName = username;
} else {
  displayName = 'Guest';
}

// Modern shorthand using ||
let displayName = username || 'Guest';
console.log(displayName);  // "Guest"`}
              showLineNumbers={false}
              highlightLines={[12]}
            />
          </div>
        </div>

        <ExplanationBox type="tip" title="Remember: ?? vs ||">
          Use <code className="text-yellow-400">||</code> when <code>0</code> or <code>""</code> should trigger the fallback.
          Use <code className="text-yellow-400">??</code> (Nullish Coalescing) when ONLY <code>null</code>/<code>undefined</code> should trigger it.
          <code className="block mt-2 text-sm">{'let count = 0; count || 10; // 10 (maybe wrong!)'}</code>
          <code className="block text-sm">{'let count = 0; count ?? 10; // 0 (correct!)'}</code>
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* PRACTICE ACTIVITY with 5-Click Hidden Solution */}
      <div className="mt-8 p-6 bg-gradient-to-br from-slate-900/80 to-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
        {/* Activity Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Play className="w-5 h-5 text-orange-400" />
              Practice Activity: Event Access Checker
            </h3>
            <p className="text-slate-400 text-sm mt-1">Combine if/else, ternary, and short-circuiting</p>
          </div>

          {/* Secret Unlock Icon */}
          <div className="relative">
            <button
              onClick={handleSecretClick}
              className={`
                p-2 rounded-lg transition-all duration-300 relative overflow-hidden
                ${showSolution 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/50' 
                  : 'bg-slate-800 text-slate-500 hover:text-slate-300 border border-slate-700 hover:border-slate-600'
                }
              `}
              title={showSolution ? "Solution unlocked!" : 'Click ' + (5 - clickCount) + ' more times to unlock solution'}
            >
              {showSolution ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
              {!showSolution && (
                <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
                  <circle cx="50%" cy="50%" r="18" fill="none" stroke="currentColor" strokeWidth="2"
                    strokeDasharray={(unlockProgress * 113) + ' 113'}
                    className="text-orange-500/50 transition-all duration-300" />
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
            <li>Write an <code className="text-yellow-400">if</code> to check if <code>age &lt; 18</code>. Log &quot;Access denied: Too young&quot;</li>
            <li>Add an <code className="text-yellow-400">else if</code> to check if <code>hasTicket === false</code>. Log &quot;Access denied: No ticket&quot;</li>
            <li>In the final <code className="text-yellow-400">else</code>, use a ternary operator: if <code>isVip</code> log &quot;Welcome VIP!&quot;, else log &quot;Welcome!&quot;</li>
            <li>Bonus: On a new line, use <code className="text-yellow-400">&amp;&amp;</code> to log &quot;Free drink included!&quot; ONLY if <code>isVip</code> is true.</li>
          </ol>
        </div>

        {/* Code Editor */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Code className="w-4 h-4 text-orange-400" />
              Your JavaScript Code:
            </label>
            <button onClick={resetActivity} className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1">
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
          <textarea
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            className="w-full h-72 p-4 bg-[#0d1117] text-slate-300 font-mono text-sm rounded-xl border border-slate-700 focus:border-orange-500/50 focus:outline-none focus:ring-2 focus:ring-orange-500/20 resize-none transition-all"
            spellCheck={false}
          />
        </div>

        {/* Hints */}
        <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-xs font-semibold text-amber-400 mb-2">💡 Hints:</p>
          <ul className="space-y-1">
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Structure: <code>if (age &lt; 18) {'{'} ... {'}'} else if (!hasTicket) {'{'} ... {'}'} else {'{'} ... {'}'}</code>
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Ternary syntax: <code>condition ? &quot;Yes&quot; : &quot;No&quot;</code>
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Short-circuit syntax: <code>isVip &amp;&amp; console.log(&quot;...&quot;)</code>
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
              <code className="text-sm text-green-300 font-mono">{`// Event Access Checker
let age = 20;
let hasTicket = true;
let isVip = false;

// 1. Check if age is 18 or older
if (age < 18) {
  console.log("Access denied: Too young");

// 2. If old enough, check if they have a ticket
} else if (!hasTicket) {
  console.log("Access denied: No ticket");

// 3. If they have a ticket, check if they are VIP
} else {
  let message = isVip ? "Welcome VIP!" : "Welcome!";
  console.log(message);
}

// 4. Bonus: Use the && operator to log "Free drink included!"
isVip && console.log("Free drink included!");`}</code>
            </pre>
            <p className="text-xs text-slate-500 mt-2">⚠️ Try to understand the solution before copying it!</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={checkSolution}
            className="flex-1 py-2.5 px-4 bg-orange-600 hover:bg-orange-500 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-orange-600/20"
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
              <span className="text-xs">{clickCount === 0 ? 'Need Help?' : clickCount + '/5'}</span>
            </button>
          )}
        </div>

        {/* Result Message */}
        {result && (
          <div className={`mt-4 p-3 rounded-lg flex items-start gap-3 animate-in slide-in-from-top-2 ${result.success ? 'bg-green-500/10 border border-green-500/30' : 'bg-red-500/10 border border-red-500/30'}`}>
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
      <div className="p-6 bg-gradient-to-br from-orange-500/5 to-red-500/5 rounded-2xl border border-orange-500/20">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <ArrowRight className="w-5 h-5 text-orange-400" />
          Quick Reference
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">if (x) {'{'} {'}'} else {'{'} {'}'}</code>
            <p className="text-xs text-slate-400 mt-2">Standard conditional branching</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">x ? a : b</code>
            <p className="text-xs text-slate-400 mt-2">Ternary (shorthand if/else)</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">x &amp;&amp; doThis()</code>
            <p className="text-xs text-slate-400 mt-2">Short-circuit "if true, run"</p>
          </div>
        </div>
      </div>

      {/* Quiz */}
      <Quiz
        question="What is the output of: let x = 5; console.log(x > 3 ? 'big' : 'small');"
        options={['small', 'big', 'true', '5']}
        correctAnswer={1}
        explanation="The condition x > 3 is true (5 is greater than 3), so the ternary operator returns 'big', which is then logged to the console."
      />

      <Quiz
        question="What does this log? let isLoggedIn = false; isLoggedIn && console.log('Hello');"
        options={['Hello', 'false', 'undefined', 'It logs nothing']}
        correctAnswer={3}
        explanation="The && operator short-circuits. Since isLoggedIn is false, it stops immediately and does NOT execute the right side (console.log). Therefore, nothing is logged."
      />
    </div>
  );
};

export default Conditionals;