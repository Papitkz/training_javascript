import { useState, useCallback } from 'react';
import { CodeBlock, ExplanationBox } from '@/components/CodeBlock';
import { Box, Play, Lock, Unlock, Sparkles, Eye, EyeOff, RotateCcw, CheckCircle2, XCircle, Lightbulb, Code, Zap, AlertTriangle, BookOpen } from 'lucide-react';
import { Quiz } from '@/components/Activity';

export const Objects = () => {
  // Activity state for 5-click reveal
  const [userCode, setUserCode] = useState(`// Create a user profile object
// It should have: firstName, lastName, and email


// Add a method called getFullName()
// It should return firstName + " " + lastName



// Add a method called updateEmail(newEmail)
// It should update the email property to newEmail



// Test your object and methods here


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
      code.includes('{') && 
      code.includes('function') &&
      code.includes('this') &&
      code.includes('console.log');

    setResult({
      success: isValid,
      message: isValid 
        ? '🎉 Excellent! You\'ve successfully created an object with methods and used the "this" keyword!' 
        : '❌ Not quite. Make sure to create an object { }, add methods using the function keyword, and use "this" inside them!'
    });
  };

  const resetActivity = () => {
    setUserCode(`// Create a user profile object
// It should have: firstName, lastName, and email


// Add a method called getFullName()
// It should return firstName + " " + lastName



// Add a method called updateEmail(newEmail)
// It should update the email property to newEmail



// Test your object and methods here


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
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
          <Box className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Objects</h1>
          <p className="text-slate-400">Keyed collections of data and complex entities</p>
        </div>
      </div>

      {/* What are Objects */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">1</div>
          <h2 className="text-xl font-bold text-white">What are Objects?</h2>
        </div>
        
        <p className="text-slate-300 mb-4 leading-relaxed">
          In real life, a single "thing" often has multiple characteristics. A user has a name, an age, an email. 
          Objects allow us to group these related variables together into a single, organized unit.
        </p>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-6">
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-amber-400" />
            Visualizing an Object
          </h3>
          <div className="bg-slate-800/50 p-4 rounded-lg font-mono text-sm max-w-md">
            <div className="text-slate-400">{'// A user object has key-value pairs:'}</div>
            <div className="mt-2">
              <span className="text-purple-400">const</span> <span className="text-blue-300">user</span> <span className="text-slate-400">= {'{'}</span>
            </div>
            <div className="ml-6 space-y-1">
              <div>
                <span className="text-cyan-300">name</span><span className="text-slate-500">:</span> <span className="text-amber-300">&quot;John&quot;</span><span className="text-slate-500">,</span> 
                <span className="text-slate-600 text-xs ml-2">{'// key : value'}</span>
              </div>
              <div>
                <span className="text-cyan-300">age</span><span className="text-slate-500">:</span> <span className="text-green-400">30</span><span className="text-slate-500">,</span>
              </div>
              <div>
                <span className="text-cyan-300">isAdmin</span><span className="text-slate-500">:</span> <span className="text-blue-400">true</span>
              </div>
            </div>
            <div className="text-slate-400">{'};'}</div>
          </div>
        </div>

        <CodeBlock
          filename="objects-intro.js"
          code={`// Creating an empty object
let emptyObject = {};

// Object with properties (key-value pairs)
let user = {
  name: "John",     // key: "name", value: "John"
  age: 30,          // key: "age", value: 30
  isAdmin: true     // key: "isAdmin", value: true
};

// A property has:
// - key (also called "name" or "identifier") before the colon
// - value after the colon (can be ANY type)`}
          highlightLines={[5, 6, 7]}
          explanations={{
            5: 'Property with key "name" and string value "John"',
            6: 'Property with key "age" and number value 30',
            7: 'Property with key "isAdmin" and boolean value true'
          }}
        />
      </section>

      <div className="section-divider" />

      {/* Accessing Properties */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">2</div>
          <h2 className="text-xl font-bold text-white">Accessing Properties</h2>
        </div>
        
        <CodeBlock
          filename="accessing-properties.js"
          code={`let user = {
  name: "John",
  age: 30,
  "likes birds": true  // multiword property name
};

// Dot notation (most common)
console.log(user.name);   // John
console.log(user.age);    // 30

// Square bracket notation
console.log(user["name"]);  // John
console.log(user["age"]);   // 30

// Square brackets required for multiword keys
console.log(user["likes birds"]);  // true

// Dot notation doesn't work with multiword keys
// console.log(user.likes birds);  // ❌ Syntax Error!`}
          highlightLines={[7, 8, 11, 12, 15]}
          explanations={{
            7: 'Dot notation: object.propertyName',
            11: 'Square brackets: object["propertyName"]',
            15: 'Multiword keys MUST use square brackets'
          }}
        />

        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
            <h3 className="font-semibold text-green-400 mb-3">Dot Notation</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>✅ <code className="text-green-400">user.name</code> - Clean syntax</li>
              <li>❌ Can&apos;t use with multiword keys</li>
              <li>❌ Can&apos;t use with dynamic keys (variables)</li>
            </ul>
          </div>
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
            <h3 className="font-semibold text-blue-400 mb-3">Square Bracket Notation</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>✅ <code className="text-blue-400">user[&quot;name&quot;]</code> - Flexible</li>
              <li>✅ Works with multiword keys</li>
              <li>✅ Works with variables: <code className="text-blue-400">user[key]</code></li>
            </ul>
          </div>
        </div>

        <ExplanationBox type="tip" title="Dynamic Property Access">
          Square brackets allow using variables as property names:
          <CodeBlock
            code={`let user = { name: "John", age: 30 };
let key = "name";

console.log(user[key]);  // "John" (evaluates variable)
console.log(user.key);   // undefined (looks for literal "key")`}
            showLineNumbers={false}
          />
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Modifying Objects */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">3</div>
          <h2 className="text-xl font-bold text-white">Modifying Objects</h2>
        </div>
        
        <CodeBlock
          filename="modifying-objects.js"
          code={`let user = { name: "John" };

// Add a new property
user.age = 30;
user["isAdmin"] = true;

// Modify an existing property
user.name = "Jane";

// Delete a property
delete user.age;

// Check if property exists
console.log("name" in user);      // true
console.log("age" in user);       // false (deleted)`}
        />

        <ExplanationBox type="warning" title="Const and Objects">
          You can change properties of an object declared with <code className="text-yellow-400">const</code>! 
          <code>const</code> only prevents reassigning the variable itself, not modifying its contents.
          <CodeBlock
            code={`const user = { name: "John" };

user.name = "Jane";   // ✅ Allowed (modifying property)
user.age = 30;        // ✅ Allowed (adding property)

user = {};             // ❌ Error! (reassigning const variable)`}
            showLineNumbers={false}
          />
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Object Methods & this */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">4</div>
          <h2 className="text-xl font-bold text-white">Object Methods &amp; The &quot;this&quot; Keyword</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          When a function is stored as a property of an object, it&apos;s called a <strong className="text-white">method</strong>. 
          To access other properties inside that method, you use the <code className="text-yellow-400">this</code> keyword.
        </p>

        <CodeBlock
          filename="object-methods.js"
          code={`let user = {
  name: "John",
  age: 30,
  
  // Method (function as property)
  greet() {
    // 'this' refers to the object that called the method
    console.log("Hi, I'm " + this.name);
  },
  
  // Method modifying object state
  birthday() {
    this.age++; // Access and modify a property
    console.log("Happy birthday! Now I'm " + this.age);
  }
};

// Call methods
user.greet();     // Hi, I'm John
user.birthday();  // Happy birthday! Now I'm 31`}
          highlightLines={[7, 8, 12, 13, 17, 18]}
          explanations={{
            7: 'this refers to the "user" object',
            8: 'this.name accesses the "name" property of the object',
            12: 'Methods can change the object\'s data',
            13: 'this.age++ increments the age property'
          }}
        />

        <ExplanationBox type="info" title="What is 'this'?">
          <code className="text-yellow-400">this</code> is a special identifier that acts as a reference to the current object. 
          It allows methods to interact with the data inside the same object. 
          <strong>Always use regular functions for object methods</strong> (not arrow functions), because arrow functions do not have their own <code>this</code>.
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Copying and Merging */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">5</div>
          <h2 className="text-xl font-bold text-white">Copying &amp; Merging (Spread Operator)</h2>
        </div>
        
        <div className="space-y-4">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              The Reference Trap
            </h3>
            <CodeBlock
              code={`let user = { name: "John", age: 30 };

// ❌ BUG: This does NOT copy the object!
// It creates another variable pointing to the SAME object in memory
let clone = user; 

clone.name = "Jane";
console.log(user.name); // "Jane" (original was changed!)`}
              showLineNumbers={false}
              highlightLines={[4, 5, 8]}
            />
          </div>

          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-green-400 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              The Fix: Object Spread {'{...obj}'}
            </h3>
            <CodeBlock
              code={`let user = { name: "John", age: 30 };

// ✅ CORRECT: Creates a true shallow copy
let clone = { ...user }; 

clone.name = "Jane";
console.log(user.name); // "John" (original is safe!)

// Merge multiple objects
let defaults = { theme: "light", lang: "en" };
let userPrefs = { theme: "dark", fontSize: 16 };

let settings = { ...defaults, ...userPrefs };
console.log(settings); 
// { theme: "dark", lang: "en", fontSize: 16 }
// "theme" is "dark" because userPrefs overwrote defaults`}
              showLineNumbers={false}
              highlightLines={[5, 8, 13]}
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
              <Play className="w-5 h-5 text-amber-400" />
              Practice Activity: User Profile Creator
            </h3>
            <p className="text-slate-400 text-sm mt-1">Build an object with methods and use the &quot;this&quot; keyword</p>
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
                    className="text-amber-500/50 transition-all duration-300" />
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
            <li>Create an object <code className="text-yellow-400">user</code> with <code>firstName</code>, <code>lastName</code>, and <code>email</code>.</li>
            <li>Add a method <code className="text-yellow-400">getFullName()</code> that returns the first and last name combined.</li>
            <li>Add a method <code className="text-yellow-400">updateEmail(newEmail)</code> that changes the email property using <code>this</code>.</li>
            <li>Test the methods using <code className="text-yellow-400">console.log()</code>.</li>
          </ol>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Code className="w-4 h-4 text-amber-400" />
              Your JavaScript Code:
            </label>
            <button onClick={resetActivity} className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1">
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
          <textarea
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            className="w-full h-72 p-4 bg-[#0d1117] text-slate-300 font-mono text-sm rounded-xl border border-slate-700 focus:border-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 resize-none transition-all"
            spellCheck={false}
          />
        </div>

        <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-xs font-semibold text-amber-400 mb-2">💡 Hints:</p>
          <ul className="space-y-1">
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Use shorthand method syntax: <code>methodName() {'{'} {'}'} </code>
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Inside the method, use <code>this.propertyName</code> to read or write data.
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Don&apos;t forget to call your methods with parentheses: <code>user.getFullName()</code>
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
              <code className="text-sm text-green-300 font-mono">{`// Create a user profile object
const user = {
  firstName: "Jane",
  lastName: "Doe",
  email: "jane@example.com",

  // Add a method called getFullName()
  getFullName() {
    return this.firstName + " " + this.lastName;
  },

  // Add a method called updateEmail(newEmail)
  updateEmail(newEmail) {
    this.email = newEmail;
  }
};

// Test your object and methods here
console.log(user.getFullName()); // "Jane Doe"
user.updateEmail("jane.doe@new.com");
console.log(user.email);         // "jane.doe@new.com"`}</code>
            </pre>
            <p className="text-xs text-slate-500 mt-2">⚠️ Try to understand the solution before copying it!</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={checkSolution}
            className="flex-1 py-2.5 px-4 bg-amber-600 hover:bg-amber-500 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-amber-600/20"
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
      <div className="p-6 bg-gradient-to-br from-amber-500/5 to-orange-500/5 rounded-2xl border border-amber-500/20">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Box className="w-5 h-5 text-amber-400" />
          Quick Reference
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-green-400 font-mono text-sm">obj.prop</code>
            <p className="text-xs text-slate-400 mt-2">Dot notation access</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">this.prop</code>
            <p className="text-xs text-slate-400 mt-2">Access inside methods</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-blue-400 font-mono text-sm">{'{...obj}'}</code>
            <p className="text-xs text-slate-400 mt-2">Safely copy an object</p>
          </div>
        </div>
      </div>

      {/* Quiz */}
      <Quiz
        question="How do you access a property with a multiword key like 'first name'?"
        options={['obj.first name', 'obj."first name"', 'obj["first name"]', 'obj->first name']}
        correctAnswer={2}
        explanation="For multiword property keys, you must use square bracket notation: obj['first name']. Dot notation only works with single-word keys that are valid JavaScript identifiers."
      />

      <Quiz
        question="What is the difference between let clone = obj; and let clone = {...obj};?"
        options={[
          "They do exactly the same thing",
          "let clone = obj; creates a copy, {...obj} creates a reference",
          "let clone = obj; creates a reference to the same object, {...obj} creates a shallow copy",
          "You cannot use let with objects"
        ]}
        correctAnswer={2}
        explanation="Assigning an object to another variable (let clone = obj) just copies the memory address. Both variables point to the EXACT same object. The spread operator {...obj} creates a new object in memory with the same properties (a shallow copy)."
      />
    </div>
  );
};

export default Objects;