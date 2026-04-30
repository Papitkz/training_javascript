import { useState, useCallback } from 'react';
import { CodeBlock, ExplanationBox } from '@/components/CodeBlock';
import { Binary, Play, Lock, Unlock, Sparkles, Eye, EyeOff, RotateCcw, CheckCircle2, XCircle, Lightbulb, Code, ArrowRight, AlertTriangle, Calculator } from 'lucide-react';
import { Quiz } from '@/components/Activity';

export const BasicOperators = () => {
  // Activity state for 5-click reveal
  const [userCode, setUserCode] = useState(`// Calculator Challenge
// Given two numbers, perform all math operations

let a = 24;
let b = 7;

// Perform math operations and store results



// Check if 'a' is divisible by 'b' (remainder is 0)



// Use logical AND to check if a > 20 AND b < 10

`);
  const [showSolution, setShowSolution] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showUnlockAnimation, setShowUnlockAnimation] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  // Handle secret icon clicks (5 clicks to unlock)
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
      code.includes('let') && 
      code.includes('console.log') &&
      code.includes('+') && 
      code.includes('%') &&
      code.includes('&&');

    setResult({
      success: isValid,
      message: isValid 
        ? '🎉 Excellent work! You\'ve correctly used math, modulo, and logical operators!' 
        : '❌ Not quite right. Make sure to use +, -, *, /, % for math and && for the logical check!'
    });
  };

  const resetActivity = () => {
    setUserCode(`// Calculator Challenge
// Given two numbers, perform all math operations

let a = 24;
let b = 7;

// Perform math operations and store results



// Check if 'a' is divisible by 'b' (remainder is 0)



// Use logical AND to check if a > 20 AND b < 10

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
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
          <Binary className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Basic Operators</h1>
          <p className="text-slate-400">Math, comparisons, and logical operations</p>
        </div>
      </div>

      {/* Math Operators */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">1</div>
          <h2 className="text-xl font-bold text-white">Math Operators</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          JavaScript supports all the basic math operations you know from school. An operator is applied to operands (values):
        </p>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-6">
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <Calculator className="w-4 h-4 text-green-400" />
            Operator Anatomy
          </h3>
          <div className="flex items-center justify-center gap-4 py-4">
            <div className="bg-blue-500/20 text-blue-400 px-4 py-2 rounded-lg font-mono text-xl">5</div>
            <div className="bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-lg font-mono text-xl font-bold">+</div>
            <div className="bg-blue-500/20 text-blue-400 px-4 py-2 rounded-lg font-mono text-xl">3</div>
            <div className="text-slate-500 px-2">=</div>
            <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-lg font-mono text-xl">8</div>
          </div>
          <div className="flex justify-around text-xs text-slate-500 mt-2">
            <span>Operand 1</span>
            <span>Operator</span>
            <span>Operand 2</span>
            <span></span>
            <span>Result</span>
          </div>
        </div>

        <CodeBlock
          filename="math-operators.js"
          code={`// Addition
let sum = 5 + 3;           // 8

// Subtraction
let difference = 10 - 4;   // 6

// Multiplication
let product = 4 * 3;       // 12

// Division
let quotient = 15 / 3;     // 5

// Remainder (modulo)
let remainder = 17 % 5;    // 2 (17 divided by 5 leaves remainder 2)

// Exponentiation
let power = 2 ** 4;        // 16 (2 to the power of 4)

// Unary plus (converts to number)
let str = "42";
let num = +str;            // 42 (number)`}
          highlightLines={[8, 11, 14, 17]}
          explanations={{
            8: 'The modulo operator % returns the remainder after division',
            11: '** raises the first number to the power of the second',
            14: 'Unary plus is a quick way to convert strings to numbers'
          }}
        />

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">Operator Reference</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-slate-400 border-b border-slate-700">
                  <th className="text-left py-2">Operator</th>
                  <th className="text-left py-2">Name</th>
                  <th className="text-left py-2">Example</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr><td className="py-2 text-yellow-400">+</td><td>Addition</td><td>5 + 3 = 8</td></tr>
                <tr><td className="py-2 text-yellow-400">-</td><td>Subtraction</td><td>10 - 4 = 6</td></tr>
                <tr><td className="py-2 text-yellow-400">*</td><td>Multiplication</td><td>4 * 3 = 12</td></tr>
                <tr><td className="py-2 text-yellow-400">/</td><td>Division</td><td>15 / 3 = 5</td></tr>
                <tr><td className="py-2 text-yellow-400">%</td><td>Remainder</td><td>17 % 5 = 2</td></tr>
                <tr><td className="py-2 text-yellow-400">**</td><td>Exponentiation</td><td>2 ** 4 = 16</td></tr>
              </tbody>
            </table>
          </div>

          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">Remainder (%) Examples</h3>
            <CodeBlock
              code={`console.log(5 % 2);    // 1 (5 = 2*2 + 1)
console.log(8 % 3);    // 2 (8 = 3*2 + 2)
console.log(10 % 5);   // 0 (10 = 5*2 + 0)

// Check if number is even
let num = 42;
console.log(num % 2 === 0);  // true

// Check if number is odd
console.log(num % 2 !== 0);  // false

// Get last digit of a number
let bigNum = 847;
console.log(bigNum % 10);    // 7`}
              showLineNumbers={false}
            />
          </div>
        </div>

        <ExplanationBox type="warning" title="Floating Point Precision">
          When using math operators with decimals, you sometimes get weird results:
          <CodeBlock
            code={`let x = 0.1;
let y = 0.2;
console.log(x + y);  // 0.30000000000000004 (not exactly 0.3!)

// This happens because computers use binary floating-point format`}
            showLineNumbers={false}
          />
        </ExplanationBox>

        <ExplanationBox type="tip" title="Fixing Float Precision">
          To fix this, multiply to whole numbers, do the math, then divide back:
          <CodeBlock
            code={`let x = 0.1;
let y = 0.2;
console.log(((x * 10) + (y * 10)) / 10);  // 0.3 ✓
// Or use .toFixed() for display:
console.log((x + y).toFixed(2));          // "0.30" (string)`}
            showLineNumbers={false}
          />
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* String Concatenation */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">2</div>
          <h2 className="text-xl font-bold text-white">String Concatenation with +</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Usually, the plus operator <code className="text-yellow-400">+</code> sums numbers. 
          But if the binary <code className="text-yellow-400">+</code> is applied to strings, it merges (concatenates) them:
        </p>

        <CodeBlock
          filename="string-concat.js"
          code={`// String concatenation
let s = "my" + "string";
console.log(s);  // mystring

// If any operand is a string, the other converts to string
console.log('1' + 2);   // "12" (number 2 becomes string)
console.log(2 + '1');   // "21" (number 2 becomes string)
console.log(2 + 2 + '1');  // "41" (2+2=4, then 4+'1'='41')
console.log('1' + 2 + 2);  // "122" ('1'+2='12', then '12'+2='122')

// Modern alternative: Template Literals
let a = 10;
let b = 20;
console.log(\`Sum is \${a + b}\`);  // "Sum is 30" (math inside \`...\` works!)`}
          highlightLines={[5, 6, 7, 8, 11]}
          explanations={{
            5: 'If one operand is string, + becomes concatenation',
            6: 'Order matters! The first + adds numbers, the second concatenates',
            7: 'String first makes ALL subsequent + operators concatenate',
            11: 'Template literals evaluate expressions inside \${...} before converting to string'
          }}
        />

        <ExplanationBox type="info" title="Order Matters">
          JavaScript evaluates expressions left to right. When it encounters a string, 
          subsequent + operations become string concatenation.
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Assignment Operators */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">3</div>
          <h2 className="text-xl font-bold text-white">Assignment Operators</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          The assignment <code className="text-yellow-400">=</code> is also an operator. 
          We often need to apply an operator to a variable and store the new result in that same variable.
        </p>

        <CodeBlock
          filename="assignment.js"
          code={`// Basic assignment
let n = 2;

// Modify-in-place operators
n += 5;   // Same as: n = n + 5 (now n = 7)
n *= 2;   // Same as: n = n * 2 (now n = 14)
n -= 3;   // Same as: n = n - 3 (now n = 11)
n /= 2;   // Same as: n = n / 2 (now n = 5.5)
n **= 2;  // Same as: n = n ** 2 (now n = 30.25)

console.log(n);  // 30.25

// Assignment returns a value
let a = 1;
let b = 2;
let c = 3 - (a = b + 1);  // a becomes 3, c becomes 0`}
          highlightLines={[4, 5, 6, 7, 8, 12, 13, 14]}
          explanations={{
            4: '+= adds the right side to the current value',
            5: '*= multiplies the current value by the right side',
            12: 'Assignment is an expression that returns the assigned value',
            13: 'a = b + 1 executes first, setting a to 3'
          }}
        />

        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800 mb-4">
          <h3 className="font-semibold text-white mb-3">Assignment Operators Reference</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
            <div className="text-slate-300"><code className="text-yellow-400">+=</code> Add and assign</div>
            <div className="text-slate-300"><code className="text-yellow-400">-=</code> Subtract and assign</div>
            <div className="text-slate-300"><code className="text-yellow-400">*=</code> Multiply and assign</div>
            <div className="text-slate-300"><code className="text-yellow-400">/=</code> Divide and assign</div>
            <div className="text-slate-300"><code className="text-yellow-400">%=</code> Remainder and assign</div>
            <div className="text-slate-300"><code className="text-yellow-400">**=</code> Exponent and assign</div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Increment/Decrement */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">4</div>
          <h2 className="text-xl font-bold text-white">Increment & Decrement</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Increasing or decreasing a number by one is among the most common numerical operations. 
          JavaScript provides special operators for this:
        </p>

        <CodeBlock
          filename="increment-decrement.js"
          code={`// Increment ++ (increase by 1)
let counter = 2;
counter++;           // Works as counter = counter + 1
console.log(counter); // 3

// Decrement -- (decrease by 1)
let count = 5;
count--;             // Works as count = count - 1
console.log(count);   // 4

// ⚠️ Can only be applied to variables!
// 5++;  // ❌ Error! Can't increment a value`}
        />

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-4">
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            Prefix vs Postfix (Important!)
          </h3>
          <p className="text-sm text-slate-400 mb-3">
            The operators <code className="text-yellow-400">++</code> and <code className="text-yellow-400">--</code> can be placed 
            either before (prefix) or after (postfix) a variable. The difference is when the value is returned:
          </p>
          <CodeBlock
            code={`let counter = 1;

// Prefix form (++counter)
// Increments FIRST, then returns the new value
let a = ++counter;   // counter becomes 2, then a = 2
console.log(a);      // 2
console.log(counter); // 2

// Reset
counter = 1;

// Postfix form (counter++)
// Returns the OLD value first, then increments
let b = counter++;   // b = 1 (old value), then counter becomes 2
console.log(b);      // 1 (got the old value!)
console.log(counter); // 2 (was incremented after)

// ⚠️ Best practice: Use them on separate lines to avoid confusion!
counter++;  // Clear and simple
--counter;  // Clear and simple`}
            showLineNumbers={false}
            highlightLines={[6, 14, 21, 22]}
          />
        </div>
      </section>

      <div className="section-divider" />

      {/* Comparison Operators */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">5</div>
          <h2 className="text-xl font-bold text-white">Comparison Operators</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          All comparison operators return a boolean value (<code className="text-yellow-400">true</code> or <code className="text-yellow-400">false</code>).
        </p>

        <CodeBlock
          filename="comparisons.js"
          code={`// Greater/Less than
console.log(2 > 1);    // true
console.log(2 < 1);    // false

// Greater/Less than or equals
console.log(5 >= 5);   // true
console.log(5 <= 4);   // false

// Equality (double equals - AVOID!)
console.log(5 == 5);   // true
console.log(5 == '5'); // true (types are converted!)

// Strict equality (triple equals - USE THIS!)
console.log(5 === 5);      // true
console.log(5 === '5');    // false (different types!)

// Not equals
console.log(5 != 4);       // true
console.log(5 !== '5');    // true (strict not equal)`}
          highlightLines={[9, 10, 13, 14]}
          explanations={{
            9: '== converts types before comparing, leading to bugs',
            10: 'String "5" becomes number 5, so they match',
            13: '=== checks both value AND type (no conversion)',
            14: 'Number 5 and string "5" have different types, so false'
          }}
        />

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">Comparison Reference</h3>
            <table className="w-full text-sm">
              <tbody className="text-slate-300">
                <tr><td className="py-1 text-yellow-400">&gt;</td><td>Greater than</td></tr>
                <tr><td className="py-1 text-yellow-400">&lt;</td><td>Less than</td></tr>
                <tr><td className="py-1 text-yellow-400">&gt;=</td><td>Greater than or equal</td></tr>
                <tr><td className="py-1 text-yellow-400">&lt;=</td><td>Less than or equal</td></tr>
                <tr className="border-t border-slate-800"><td className="py-1 text-red-400">==</td><td>Loose equality (avoid)</td></tr>
                <tr><td className="py-1 text-green-400">===</td><td>Strict equality (use)</td></tr>
                <tr><td className="py-1 text-red-400">!=</td><td>Loose not equal (avoid)</td></tr>
                <tr><td className="py-1 text-green-400">!==</td><td>Strict not equal (use)</td></tr>
              </tbody>
            </table>
          </div>

          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">String Comparison</h3>
            <p className="text-xs text-slate-400 mb-2">Strings are compared letter-by-letter (lexicographically):</p>
            <CodeBlock
              code={`console.log('Z' > 'A');        // true
console.log('Glow' > 'Glee');  // true ('o' > 'l')
console.log('Bee' > 'Be');     // true (longer wins)

// Lowercase letters are greater than uppercase!
console.log('a' > 'Z');        // true`}
              showLineNumbers={false}
            />
          </div>
        </div>

        <ExplanationBox type="warning" title="== vs === (The Golden Rule)">
          <code className="text-red-400">==</code> converts types before comparing, which leads to weird bugs:
          <CodeBlock
            code={`console.log(0 == false);   // true (0 becomes false)
console.log('' == false);  // true (empty string becomes 0)
console.log(null == undefined); // true

// ALWAYS use === to be safe!
console.log(0 === false);  // false (number vs boolean)
console.log('' === false); // false (string vs boolean)
console.log(null === undefined); // false`}
            showLineNumbers={false}
          />
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Logical Operators */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">6</div>
          <h2 className="text-xl font-bold text-white">Logical Operators</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Logical operators can be applied to any types, not just booleans. They return the actual value, not just true/false.
        </p>

        <div className="space-y-4">
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">|| (OR)</h3>
            <p className="text-sm text-slate-400 mb-3">
              Returns the <strong className="text-white">first truthy</strong> value. If all are falsy, returns the last value.
            </p>
            <CodeBlock
              code={`console.log(true || false);        // true
console.log(false || true);        // true
console.log(false || false);       // false

// ⚡ Advanced: Returns the VALUE, not just true/false
console.log(1 || 0);               // 1 (first truthy)
console.log(null || "default");    // "default" (null is falsy)
console.log(0 || "hello");         // "hello" (0 is falsy)

// Practical: Default values
let userName = "";
let displayName = userName || "Anonymous";
console.log(displayName);  // "Anonymous"`}
              showLineNumbers={false}
              highlightLines={[6, 7, 8, 11]}
            />
          </div>

          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">&& (AND)</h3>
            <p className="text-sm text-slate-400 mb-3">
              Returns the <strong className="text-white">first falsy</strong> value. If all are truthy, returns the last value.
            </p>
            <CodeBlock
              code={`console.log(true && true);          // true
console.log(true && false);         // false
console.log(false && true);         // false

// ⚡ Advanced: Returns the VALUE, not just true/false
console.log(1 && 0);                // 0 (first falsy)
console.log(1 && 5);                // 5 (all truthy, returns last)
console.log(null && "hello");       // null (first is falsy)

// Practical: Safe property access
let user = null;
// console.log(user.name);  // Error! Cannot read property of null
console.log(user && user.name);     // null (short-circuits safely)`}
              showLineNumbers={false}
              highlightLines={[6, 7, 8, 12]}
            />
          </div>

          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">! (NOT)</h3>
            <p className="text-sm text-slate-400 mb-3">
              Converts the operand to boolean and returns the inverse.
            </p>
            <CodeBlock
              code={`console.log(!true);            // false
console.log(!0);               // true (0 is falsy)
console.log(!"");              // true (empty string is falsy)
console.log(!"hello");         // false (non-empty is truthy)

// Double NOT !! converts to boolean explicitly
console.log(!!null);           // false
console.log(!!"hello");        // true`}
              showLineNumbers={false}
            />
          </div>
        </div>

        <ExplanationBox type="tip" title="Operator Precedence">
          NOT (!) has higher precedence than AND (&&), which has higher precedence than OR (||).
          <CodeBlock
            code={`// When in doubt, use parentheses for clarity!
let result = (a || b) && c;  // Different from:
let result2 = a || (b && c);`}
            showLineNumbers={false}
          />
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Nullish Coalescing */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">7</div>
          <h2 className="text-xl font-bold text-white">Nullish Coalescing Operator ??</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          The <code className="text-yellow-400">??</code> operator returns the first argument if it&apos;s not <code className="text-yellow-400">null</code> or <code className="text-yellow-400">undefined</code>. 
          Otherwise, it returns the second argument. It&apos;s like <code className="text-yellow-400">||</code> but safer for numbers/empty strings.
        </p>

        <CodeBlock
          filename="nullish.js"
          code={`// The problem with ||
let count = 0;
console.log(count || 10);    // 10 (0 is falsy, so it returns 10!)
// But 0 is a valid number!

// The solution: ??
console.log(count ?? 10);    // 0 (0 is not null/undefined, keeps 0)

let name = "";
console.log(name || "Anonymous");  // "Anonymous" (empty string is falsy)
console.log(name ?? "Anonymous");  // "" (empty string is not null/undefined)

// Practical use case: API responses
let userRole = null; // Could be null if not fetched yet
let roleToDisplay = userRole ?? "Guest";
console.log(roleToDisplay);  // "Guest"`}
          highlightLines={[4, 8, 11, 12, 15, 16]}
          explanations={{
            4: '|| treats 0 as falsy, which might not be what you want',
            8: '?? only cares about null and undefined. 0 and "" are kept!',
            11: 'Use ?? when 0 or "" are valid meaningful values',
            15: 'Perfect for setting defaults for potentially missing data'
          }}
        />
      </section>

      <div className="section-divider" />

      {/* PRACTICE ACTIVITY with 5-Click Hidden Solution */}
      <div className="mt-8 p-6 bg-gradient-to-br from-slate-900/80 to-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
        {/* Activity Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Play className="w-5 h-5 text-green-400" />
              Practice Activity: Calculator Challenge
            </h3>
            <p className="text-slate-400 text-sm mt-1">Practice using math, modulo, and logical operators</p>
          </div>

          {/* Secret Unlock Icon - Click 5 times to reveal solution */}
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
              {showSolution ? (
                <Unlock className="w-5 h-5" />
              ) : (
                <Lock className="w-5 h-5" />
              )}

              {/* Progress ring around icon */}
              {!showSolution && (
                <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
                  <circle
                    cx="50%"
                    cy="50%"
                    r="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray={(unlockProgress * 113) + ' 113'}
                    className="text-green-500/50 transition-all duration-300"
                  />
                </svg>
              )}
            </button>

            {/* Tooltip showing progress */}
            {!showSolution && clickCount > 0 && (
              <div className="absolute right-0 top-full mt-2 px-2 py-1 bg-slate-800 text-xs text-slate-300 rounded border border-slate-700 whitespace-nowrap z-10">
                {clickCount}/5 clicks to unlock
              </div>
            )}

            {/* Unlock animation */}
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
            <li>Variables <code className="text-yellow-400">a</code> (24) and <code className="text-yellow-400">b</code> (7) are provided</li>
            <li>Calculate sum, difference, product, quotient, remainder, and power. Store in variables.</li>
            <li>Check if <code className="text-yellow-400">a</code> is divisible by <code className="text-yellow-400">b</code> using <code className="text-yellow-400">%</code> and <code className="text-yellow-400">===</code></li>
            <li>Use <code className="text-yellow-400">&&</code> to check if <code>a &gt; 20</code> AND <code>b &lt; 10</code></li>
            <li>Log all results using <code className="text-yellow-400">console.log()</code></li>
          </ol>
        </div>

        {/* Code Editor */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Code className="w-4 h-4 text-green-400" />
              Your JavaScript Code:
            </label>
            <button
              onClick={resetActivity}
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>
          <textarea
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            className="w-full h-64 p-4 bg-[#0d1117] text-slate-300 font-mono text-sm rounded-xl border border-slate-700 focus:border-green-500/50 focus:outline-none focus:ring-2 focus:ring-green-500/20 resize-none transition-all"
            spellCheck={false}
          />
        </div>

        {/* Hints */}
        <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-xs font-semibold text-amber-400 mb-2">💡 Hints:</p>
          <ul className="space-y-1">
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Create variables like <code>let sum = a + b;</code> for each operation
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              For &quot;divisible&quot;, check if the remainder equals 0: <code>a % b === 0</code>
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              {'Use the AND operator: <code>a > 20 && b < 10</code>'}
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Power/exponentiation uses two asterisks: <code>a ** b</code>
            </li>
          </ul>
        </div>

        {/* Hidden Solution - Only shown after 5 clicks */}
        <div 
          className={`
            overflow-hidden transition-all duration-500 ease-in-out mb-4
            ${showSolution ? 'max-h-[700px] opacity-100' : 'max-h-0 opacity-0'}
          `}
        >
          <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-green-400 flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Solution Revealed!
              </h4>
              <button
                onClick={() => setShowSolution(false)}
                className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1"
              >
                <EyeOff className="w-3 h-3" />
                Hide
              </button>
            </div>
            <pre className="p-3 bg-[#0d1117] rounded-lg overflow-x-auto">
              <code className="text-sm text-green-300 font-mono">{`// Calculator Challenge
// Given two numbers, perform all math operations

let a = 24;
let b = 7;

// Perform math operations and store results
let sum = a + b;
let difference = a - b;
let product = a * b;
let quotient = a / b;
let remainder = a % b;
let power = a ** b;

console.log('Sum:', sum);
console.log('Difference:', difference);
console.log('Product:', product);
console.log('Quotient:', quotient);
console.log('Remainder:', remainder);
console.log('Power:', power);

// Check if 'a' is divisible by 'b' (remainder is 0)
let isDivisible = a % b === 0;
console.log('Is divisible:', isDivisible);

// Use logical AND to check if a > 20 AND b < 10
let isValid = a > 20 && b < 10;
console.log('Both conditions met:', isValid);`}</code>
            </pre>
            <p className="text-xs text-slate-500 mt-2">
              ⚠️ Try to understand the solution before copying it!
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={checkSolution}
            className="flex-1 py-2.5 px-4 bg-green-600 hover:bg-green-500 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-green-600/20"
          >
            <CheckCircle2 className="w-4 h-4" />
            Check My Solution
          </button>

          {/* Alternative unlock button */}
          {!showSolution && (
            <button
              onClick={handleSecretClick}
              className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-400 font-medium rounded-lg transition-all duration-200 flex items-center gap-2 border border-slate-700"
            >
              <Lock className="w-4 h-4" />
              <span className="text-xs">
                {clickCount === 0 ? 'Need Help?' : clickCount + '/5'}
              </span>
            </button>
          )}
        </div>

        {/* Result Message */}
        {result && (
          <div className={`
            mt-4 p-3 rounded-lg flex items-start gap-3 animate-in slide-in-from-top-2
            ${result.success ? 'bg-green-500/10 border border-green-500/30' : 'bg-red-500/10 border border-red-500/30'}
          `}>
            {result.success ? (
              <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <p className={`text-sm font-medium ${result.success ? 'text-green-400' : 'text-red-400'}`}>
                {result.success ? 'Correct!' : 'Not Quite'}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">{result.message}</p>
            </div>
          </div>
        )}

        {/* Secret hint */}
        {!showSolution && (
          <p className="mt-3 text-xs text-center text-slate-600">
            💡 Stuck? Try clicking the lock icon multiple times...
          </p>
        )}
      </div>

      {/* Quick Reference */}
      <div className="p-6 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-2xl border border-green-500/20">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <ArrowRight className="w-5 h-5 text-green-400" />
          Quick Reference
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">===</code>
            <p className="text-xs text-slate-400 mt-2">Strict equality (best practice)</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">||</code>
            <p className="text-xs text-slate-400 mt-2">OR: returns first truthy</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">??</code>
            <p className="text-xs text-slate-400 mt-2">Nullish: returns first non-null</p>
          </div>
        </div>
      </div>

      {/* Quiz */}
      <Quiz
        question="What is the result of 5 === '5'?"
        options={['true', 'false', 'undefined', 'NaN']}
        correctAnswer={1}
        explanation="5 === '5' returns false because === is strict equality and checks both value AND type. The number 5 is not the same type as the string '5', so they are not strictly equal."
      />

      <Quiz
        question="What does console.log(0 || 'Hello') output?"
        options={['0', "'Hello'", 'true', 'false']}
        correctAnswer={1}
        explanation="The || (OR) operator returns the first truthy value. Since 0 is a falsy value in JavaScript, it skips 0 and returns 'Hello'."
      />

      <Quiz
        question="What does console.log(0 ?? 'Hello') output?"
        options={['0', "'Hello'", 'true', 'undefined']}
        correctAnswer={0}
        explanation="The ?? (Nullish Coalescing) operator only checks for null or undefined. 0 is neither null nor undefined, so it returns 0. This makes ?? safer than || for numbers."
      />
    </div>
  );
};

export default BasicOperators;