import { useState, useCallback } from 'react';
import { CodeBlock, ExplanationBox } from '@/components/CodeBlock';
import { Database, Hash, Text, ToggleLeft, HelpCircle, Play, Lock, Unlock, Sparkles, Eye, EyeOff, RotateCcw, CheckCircle2, XCircle, Lightbulb, Code, ArrowRight, Zap, BookOpen, Layers, AlertTriangle, CheckCircle, XCircle as XCircleIcon } from 'lucide-react';
import { Quiz } from '@/components/Activity';

export const DataTypes = () => {
  // Activity state for 5-click reveal
  const [userCode, setUserCode] = useState(`// Exercise: Type Detective
// Given the following values, use typeof to find their types

let mystery1 = "42";
let mystery2 = 42;
let mystery3 = true;
let mystery4 = null;
let mystery5 = undefined;
let mystery6 = {};
let mystery7 = [];
let mystery8 = NaN;

// Use typeof to check each value and store results



// Create a summary of which ones are "falsy"



// Output all the type checks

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
      code.includes('typeof') && 
      code.includes('mystery') &&
      code.includes('console.log') &&
      (code.includes('"string"') || code.includes("'string'")) &&
      (code.includes('"object"') || code.includes("'object'"));

    setResult({
      success: isValid,
      message: isValid 
        ? '🎉 Excellent work! You\'ve correctly used typeof to identify data types!' 
        : '❌ Not quite right. Make sure to use typeof for each mystery value and log the results!'
    });
  };

  const resetActivity = () => {
    setUserCode(`// Exercise: Type Detective
// Given the following values, use typeof to find their types

let mystery1 = "42";
let mystery2 = 42;
let mystery3 = true;
let mystery4 = null;
let mystery5 = undefined;
let mystery6 = {};
let mystery7 = [];
let mystery8 = NaN;

// Use typeof to check each value and store results



// Create a summary of which ones are "falsy"



// Output all the type checks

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
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <Database className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Data Types</h1>
          <p className="text-slate-400">Understanding JavaScript's type system</p>
        </div>
      </div>

      {/* Dynamic Typing */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">1</div>
          <h2 className="text-xl font-bold text-white">Dynamic Typing</h2>
        </div>
        
        <p className="text-slate-300 mb-4 leading-relaxed">
          JavaScript is a <strong className="text-white">loosely typed</strong> and <strong className="text-white">dynamic</strong> language. 
          Variables in JavaScript are not directly associated with any particular value type, and any variable can be assigned 
          (and re-assigned) values of all types:
        </p>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-6">
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-purple-400" />
            Static vs Dynamic Typing
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h4 className="font-semibold text-blue-400 mb-2">Static Typing (Java, C++)</h4>
              <code className="text-xs text-slate-400 block mb-2">
                <span className="text-yellow-400">int</span> age = 25;<br/>
                age = "twenty"; <span className="text-red-400">// ❌ Error!</span>
              </code>
              <p className="text-xs text-slate-500">Type is fixed at declaration</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h4 className="font-semibold text-purple-400 mb-2">Dynamic Typing (JavaScript)</h4>
              <code className="text-xs text-slate-400 block mb-2">
                <span className="text-yellow-400">let</span> age = 25;<br/>
                age = "twenty"; <span className="text-green-400">// ✅ OK!</span>
              </code>
              <p className="text-xs text-slate-500">Type can change at runtime</p>
            </div>
          </div>
        </div>

        <CodeBlock
          filename="dynamic-typing.js"
          code={`let foo = 42;       // foo is now a number
foo = 'bar';        // foo is now a string
foo = true;         // foo is now a boolean
foo = null;         // foo is now null

console.log(foo);   // Output: null

// You can check the type at any time
console.log(typeof foo);   // "object" (null is special!)
foo = 'hello';
console.log(typeof foo);   // "string"`}
          highlightLines={[1, 2, 3, 4, 7, 8, 9, 10]}
          explanations={{
            1: 'foo starts as a number',
            2: 'foo is reassigned to a string',
            3: 'foo is reassigned to a boolean',
            4: 'foo is reassigned to null',
            7: 'typeof operator tells you the current type',
            10: 'After reassignment, typeof returns the new type'
          }}
        />

        <ExplanationBox type="info" title="Type Flexibility">
          Unlike languages like Java or C++, JavaScript variables can hold any type of value 
          and can change types at runtime. This provides flexibility but requires careful attention to types.
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* JavaScript Type Overview */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">2</div>
          <h2 className="text-xl font-bold text-white">JavaScript Type Overview</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          JavaScript has <strong className="text-white">8 data types</strong> total: 7 primitives and 1 object type.
        </p>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Layers className="w-4 h-4 text-purple-400" />
            <h3 className="font-semibold text-white">The 8 JavaScript Data Types</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-semibold text-green-400 mb-3">Primitive Types (7)</h4>
              <div className="space-y-2">
                {[
                  { name: 'Number', example: '42, 3.14, NaN', icon: '🔢' },
                  { name: 'String', example: '"Hello", \'World\'', icon: '📝' },
                  { name: 'Boolean', example: 'true, false', icon: '🔘' },
                  { name: 'undefined', example: 'let x;', icon: '❓' },
                  { name: 'null', example: 'let x = null;', icon: '∅' },
                  { name: 'BigInt', example: '9007199254740991n', icon: '🔢' },
                  { name: 'Symbol', example: "Symbol('id')", icon: '🔒' },
                ].map(type => (
                  <div key={type.name} className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-2">
                    <span className="text-lg">{type.icon}</span>
                    <div>
                      <span className="text-sm font-mono text-white">{type.name}</span>
                      <span className="text-xs text-slate-500 ml-2">{type.example}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-blue-400 mb-3">Reference Type (1)</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-2">
                  <span className="text-lg">📦</span>
                  <div>
                    <span className="text-sm font-mono text-white">Object</span>
                  <span className="text-xs text-slate-500 ml-2">{'{name: "John", age: 30}'}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <p className="text-xs text-blue-300 font-semibold mb-2">Object subtypes:</p>
                <ul className="text-xs text-slate-400 space-y-1">
                  <li>• <code className="text-yellow-400">Object</code> - {`{ key: value }`}</li>
                  <li>• <code className="text-yellow-400">Array</code> - [1, 2, 3]</li>
                  <li>• <code className="text-yellow-400">Function</code> - function() {}</li>
                  <li>• <code className="text-yellow-400">Date</code> - new Date()</li>
                  <li>• <code className="text-yellow-400">RegExp</code> - /pattern/</li>
                  <li>• <code className="text-yellow-400">Map/Set</code> - new Map()</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Primitive Values */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">3</div>
          <h2 className="text-xl font-bold text-white">Primitive Values</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          The set of types in the JavaScript language consists of primitive values and objects. 
          Let's explore the primitive types:
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {/* Number */}
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Hash className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Number</h3>
                <p className="text-xs text-slate-400">Integers and floating-point</p>
              </div>
            </div>
            <CodeBlock
              code={`let integer = 42;
let float = 3.14;
let negative = -10;
let scientific = 2.5e6;  // 2,500,000
let hex = 0xff;           // 255
let octal = 0o77;         // 63

// Special numeric values
let infinity = Infinity;
let negInfinity = -Infinity;
let notANumber = NaN;

// Common operations
console.log(10 / 0);      // Infinity
console.log(0 / 0);       // NaN
console.log(typeof NaN);  // "number" (weird!)`}
              showLineNumbers={false}
            />
            <div className="mt-3 p-2 bg-amber-500/10 border border-amber-500/20 rounded">
              <p className="text-xs text-amber-300 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                NaN means "Not a Number" but its type is still "number"!
              </p>
            </div>
          </div>

          {/* String */}
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                <Text className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">String</h3>
                <p className="text-xs text-slate-400">Text data</p>
              </div>
            </div>
            <CodeBlock
              code={`let str = "Hello";
let str2 = 'Single quotes';
let name = 'Alice';

// Template literals (backticks)
let greeting = \`Hello, \${name}!\`;
let multiline = \`
  Line 1
  Line 2
\`;

// String properties
console.log(str.length);     // 5
console.log(str[0]);         // "H"

// Escape sequences
let quote = "He said \\"Hi\\"";
let newline = "Line1\\nLine2";`}
              showLineNumbers={false}
            />
          </div>

          {/* Boolean */}
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <ToggleLeft className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Boolean</h3>
                <p className="text-xs text-slate-400">true or false</p>
              </div>
            </div>
            <CodeBlock
              code={`let isActive = true;
let isLoggedIn = false;
let hasPermission = true;

// Results of comparisons
console.log(5 > 3);         // true
console.log(5 === '5');     // false
console.log(5 == '5');      // true (coercion!)

// Used in conditions
if (isActive) {
  console.log('Active!');
}`}
              showLineNumbers={false}
            />
            <div className="mt-3 p-2 bg-blue-500/10 border border-blue-500/20 rounded">
              <p className="text-xs text-blue-300 flex items-center gap-1">
                <Zap className="w-3 h-3" />
                Always use === (strict equality) to avoid type coercion!
              </p>
            </div>
          </div>

          {/* Null & Undefined */}
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gray-500/20 flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-gray-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Null & Undefined</h3>
                <p className="text-xs text-slate-400">Empty or unknown values</p>
              </div>
            </div>
            <CodeBlock
              code={`// undefined - variable exists but no value
let notAssigned;
console.log(notAssigned);  // undefined

// null - intentionally empty
let user = null;

// Key differences:
console.log(typeof undefined); // "undefined"
console.log(typeof null);      // "object" (bug!)

console.log(null === undefined);    // false
console.log(null == undefined);     // true

// When each is used:
// undefined: default value, missing props
// null: intentional empty value`}
              showLineNumbers={false}
            />
          </div>
        </div>

        <ExplanationBox type="tip" title="Quote Types">
          JavaScript has 3 types of quotes for strings:
          <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
            <li><strong>Double quotes:</strong> "Hello" - traditional</li>
            <li><strong>Single quotes:</strong> 'Hello' - traditional</li>
            <li><strong>Backticks:</strong> `Hello` - template literals with ${'${expression}'}</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2">Backticks also allow multiline strings and expression interpolation!</p>
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* BigInt and Symbol */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">4</div>
          <h2 className="text-xl font-bold text-white">BigInt and Symbol</h2>
        </div>
        
        <div className="space-y-4">
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">BigInt</h3>
            <p className="text-sm text-slate-400 mb-3">
              For integers larger than Number.MAX_SAFE_INTEGER (9,007,199,254,740,991).
              BigInt numbers are rarely needed but important for specific use cases like cryptography or large calculations.
            </p>
            <CodeBlock
              code={`// The limit of regular numbers
console.log(Number.MAX_SAFE_INTEGER);
// 9007199254740991

// Beyond the limit, precision is lost
console.log(9007199254740991 + 1);
// 9007199254740992 (correct)

console.log(9007199254740991 + 2);
// 9007199254740992 (WRONG! Should be 93)

// BigInt solves this!
const hugeNumber = 9007199254740991n;
console.log(hugeNumber + 1n);  // 9007199254740992n
console.log(hugeNumber + 2n);  // 9007199254740993n (correct!)

// Create BigInt
const alsoHuge = BigInt('123456789012345678901234567890');

// Can't mix BigInt with regular numbers
// console.log(hugeNumber + 1);  // Error!
console.log(hugeNumber + BigInt(1));  // OK!`}
              showLineNumbers={false}
            />
          </div>

          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3">Symbol</h3>
            <p className="text-sm text-slate-400 mb-3">
              Creates unique identifiers for objects. Every Symbol() call is guaranteed to return a unique symbol.
              Symbols are mainly used for advanced object patterns.
            </p>
            <CodeBlock
              code={`const id1 = Symbol('id');
const id2 = Symbol('id');

console.log(id1 === id2);  // false - each is unique!
console.log(id1.description);  // "id"

// Used as object property keys
const user = {
  name: 'John',
  [Symbol('id')]: 123,   // Hidden property
  [Symbol('id')]: 456    // Different symbol, different key
};

// Symbols are not enumerated in for...in
for (let key in user) {
  console.log(key);  // Only "name"
}`}
              showLineNumbers={false}
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Objects */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">5</div>
          <h2 className="text-xl font-bold text-white">Objects</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          The object type is special. All other types are called "primitive" because their values can contain only a single thing. 
          In contrast, objects are used to store collections of data and more complex entities.
        </p>

        <CodeBlock
          filename="objects.js"
          code={`// Object with properties
let user = {
  name: "John",
  age: 30,
  isAdmin: true,
  address: {        // Nested object
    city: "New York",
    country: "USA"
  },
  hobbies: ["coding", "reading"]  // Array inside object
};

// Accessing properties
console.log(user.name);           // John
console.log(user["age"]);         // 30 (bracket notation)
console.log(user.address.city);   // New York

// Array (special type of object)
let fruits = ["Apple", "Orange", "Plum"];
console.log(fruits[0]);           // Apple
console.log(typeof fruits);       // "object"

// Function (special type of object)
function greet() {
  console.log("Hello!");
}
console.log(typeof greet);        // "function"

// Date, RegExp, etc. are also objects
let date = new Date();
console.log(typeof date);         // "object"`}
          highlightLines={[2, 9, 10, 14, 19, 22, 27]}
          explanations={{
            2: 'Objects use curly braces with key-value pairs',
            9: 'Objects can contain other objects (nesting)',
            10: 'Objects can contain arrays',
            14: 'Bracket notation allows dynamic property access',
            19: 'Arrays are actually objects in JavaScript!',
            22: 'Functions have their own typeof result: "function"',
            27: 'Date and other complex types are also objects'
          }}
        />

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-6">
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-400" />
            Primitive vs Reference Values
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h4 className="font-semibold text-green-400 mb-2">Primitive</h4>
              <ul className="text-xs text-slate-400 space-y-1">
                <li>• Stored directly in the variable</li>
                <li>• Copied by value</li>
                <li>• Compared by value</li>
              </ul>
              <code className="text-xs text-slate-500 block mt-2">
                let a = 5;<br/>
                let b = a;  <span className="text-green-400">// b gets copy of 5</span><br/>
                a = 10;<br/>
                console.log(b); <span className="text-green-400">// 5 (unchanged)</span>
              </code>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h4 className="font-semibold text-blue-400 mb-2">Reference (Object)</h4>
              <ul className="text-xs text-slate-400 space-y-1">
                <li>• Variable stores a reference (pointer)</li>
                <li>• Copied by reference</li>
                <li>• Compared by reference</li>
              </ul>
             <code className="text-xs text-slate-500 block mt-2">
              let a = {'{x: 5}'};<br/>
              let b = a;  <span className="text-red-400">// b points to same object</span><br/>
              a.x = 10;<br/>
              console.log(b.x); <span className="text-red-400">// 10 (changed!)</span>
            </code>
            </div>
          </div>
        </div>

        <ExplanationBox type="info" title="Objects deserve special treatment">
          Being that important, objects deserve a special treatment. We'll deal with them in detail 
          in the Objects chapter after we learn more about primitives.
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* The typeof Operator */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">6</div>
          <h2 className="text-xl font-bold text-white">The typeof Operator</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          The <code className="text-yellow-400">typeof</code> operator returns the type of the argument as a string. 
          It's useful when you want to process values of different types differently or just want to do a quick check.
        </p>

        <CodeBlock
          filename="typeof.js"
          code={`// Check primitive types
typeof undefined      // "undefined"
typeof 0              // "number"
typeof 10n            // "bigint"
typeof true           // "boolean"
typeof "foo"          // "string"
typeof Symbol('id')   // "symbol"

// Check object types
typeof {}             // "object"
typeof []             // "object" (arrays are objects!)
typeof null           // "object" (this is a known bug!)
typeof function(){}   // "function"

// Practical usage
function processValue(value) {
  if (typeof value === "string") {
    console.log("String length:", value.length);
  } else if (typeof value === "number") {
    console.log("Double:", value * 2);
  } else {
    console.log("Unknown type:", typeof value);
  }
}

processValue("hello");  // String length: 5
processValue(21);       // Double: 42
processValue(true);     // Unknown type: boolean`}
          highlightLines={[1, 8, 14, 15, 16, 19, 20, 21, 22]}
          explanations={{
            1: 'typeof returns a string indicating the type',
            8: 'Arrays return "object" - use Array.isArray() to check',
            14: 'null returns "object" due to a historical bug',
            15: 'Functions return "function" (special case)',
            19: 'typeof is perfect for runtime type checking',
            20: 'Compare typeof result with string literals'
          }}
        />

        <ExplanationBox type="warning" title="The typeof null bug">
          <code className="text-yellow-400">typeof null</code> returns <code className="text-yellow-400">"object"</code> 
          - this is a well-known bug in JavaScript that exists for historical reasons. 
          null is not actually an object, it's a primitive value. To check for null specifically:
          <code className="block mt-2 text-sm text-green-400">value === null  // Use strict equality</code>
        </ExplanationBox>

        <ExplanationBox type="tip" title="Better Array Checking">
          Since <code>typeof []</code> returns <code>"object"</code>, use Array.isArray() instead:
          <code className="block mt-2 text-sm">Array.isArray([]) // true</code>
          <code className="block text-sm">Array.isArray({}) // false</code>
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Type Conversions */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">7</div>
          <h2 className="text-xl font-bold text-white">Type Conversions</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          JavaScript automatically converts types in many situations, but you can also convert types explicitly.
        </p>

        <div className="space-y-6">
          {/* String Conversion */}
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <span className="text-green-400">📝</span> String Conversion
            </h3>
            <CodeBlock
              code={`// Explicit conversion with String()
let value = true;
console.log(typeof value);    // "boolean"
console.log(String(value));   // "true"
console.log(String(123));     // "123"
console.log(String(null));    // "null"
console.log(String(undefined)); // "undefined"

// Automatic string conversion
console.log(123 + '');        // "123" (empty string trick)
console.log('Hello' + 42);   // "Hello42" (concatenation)
console.log(\`\${true}\`);        // "true" (template literal)

// String() calls toString() method on objects
let obj = { name: 'John' };
console.log(String(obj));     // "[object Object]"
console.log(obj.toString());  // "[object Object]`}
              showLineNumbers={false}
            />
          </div>

          {/* Numeric Conversion */}
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <span className="text-blue-400">🔢</span> Numeric Conversion
            </h3>
            <CodeBlock
              code={`// Explicit conversion with Number()
console.log(Number("123"));       // 123
console.log(Number("  123  "));   // 123 (whitespace trimmed)
console.log(Number("123z"));      // NaN (invalid characters)
console.log(Number(""));          // 0
console.log(Number(true));        // 1
console.log(Number(false));       // 0
console.log(Number(null));        // 0
console.log(Number(undefined));   // NaN

// Shorthand: Unary plus
console.log(+"123");              // 123
console.log(+true);               // 1
console.log(+"");                 // 0

// Automatic in math operations
console.log("6" / "2");           // 3
console.log("6" * "2");           // 12
console.log("6" - "2");           // 4
console.log("6" + "2");           // "62" (string concat!)

// parseInt and parseFloat for partial conversion
console.log(parseInt("123px"));   // 123
console.log(parseFloat("3.14em")); // 3.14
console.log(parseInt("0xFF", 16)); // 255 (hex base)`}
              showLineNumbers={false}
            />
            <div className="mt-3 p-2 bg-red-500/10 border border-red-500/20 rounded">
              <p className="text-xs text-red-300 flex items-center gap-1">
                <XCircleIcon className="w-3 h-3" />
                Watch out! "6" + "2" = "62" (string concatenation), but "6" - "2" = 4 (math)!
              </p>
            </div>
          </div>

          {/* Boolean Conversion */}
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <span className="text-purple-400">🔘</span> Boolean Conversion
            </h3>
            <CodeBlock
              code={`// Explicit conversion with Boolean()
console.log(Boolean(1));          // true
console.log(Boolean(0));          // false
console.log(Boolean("hello"));    // true
console.log(Boolean(""));         // false
console.log(Boolean("0"));        // true (non-empty string!)
console.log(Boolean(" "));        // true (space is not empty!)
console.log(Boolean(null));       // false
console.log(Boolean(undefined));  // false
console.log(Boolean(NaN));        // false
console.log(Boolean({}));         // true (objects are truthy!)
console.log(Boolean([]));         // true (arrays are truthy!)

// Automatic in logical operations
let value = "hello";
if (value) {
  console.log("value is truthy!");
}

// Double NOT trick for boolean conversion
console.log(!!"hello");  // true
console.log(!!"");       // false
console.log(!!0);        // false`}
              showLineNumbers={false}
            />
          </div>
        </div>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mt-6">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            The 6 Falsy Values (memorize these!)
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { value: 'false', explanation: 'The boolean false' },
              { value: '0', explanation: 'The number zero' },
              { value: '-0', explanation: 'Negative zero' },
              { value: '0n', explanation: 'BigInt zero' },
              { value: '""', explanation: 'Empty string' },
              { value: 'null', explanation: 'Intentional absence' },
              { value: 'undefined', explanation: 'Uninitialized value' },
              { value: 'NaN', explanation: 'Not a Number' },
            ].map(item => (
              <div key={item.value} className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                <code className="text-sm font-mono text-red-400">{item.value}</code>
                <p className="text-xs text-slate-500 mt-1">{item.explanation}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
            <p className="text-xs text-green-300">
              <CheckCircle className="w-3 h-3 inline mr-1" />
              Everything else is <strong>truthy</strong>! Including: "0" (string), [] (empty array), {} (empty object), -1 (negative number)
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Common Pitfalls */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">8</div>
          <h2 className="text-xl font-bold text-white">Common Type Pitfalls</h2>
        </div>
        
        <CodeBlock
          filename="pitfalls.js"
          code={`// Pitfall 1: String concatenation vs addition
console.log("5" + 3);      // "53" (string concatenation)
console.log("5" - 3);      // 2 (numeric subtraction)
console.log("5" * 3);      // 15 (numeric multiplication)
console.log(+"5" + 3);     // 8 (convert to number first)

// Pitfall 2: Loose equality (==) vs strict (===)
console.log(5 == "5");     // true (type coercion!)
console.log(5 === "5");    // false (different types)
console.log(null == undefined);   // true
console.log(null === undefined);  // false
console.log(0 == false);   // true
console.log(0 === false);  // false
console.log("" == false);  // true
console.log("" === false); // false

// Pitfall 3: NaN is not equal to itself!
console.log(NaN == NaN);   // false
console.log(NaN === NaN);  // false
console.log(Number.isNaN(NaN));  // true (correct way to check)

// Pitfall 4: Empty array/object are truthy
if ([]) console.log("Empty array is truthy!");
if ({}) console.log("Empty object is truthy!");`}
          highlightLines={[1, 2, 3, 4, 7, 8, 9, 10, 11, 12, 13, 16, 17, 18]}
          explanations={{
            1: '+ with a string triggers concatenation, not math',
            7: '== converts types before comparing (avoid this!)',
            8: '=== compares both value AND type (use this!)',
            16: 'NaN is the only value not equal to itself',
            17: 'Use Number.isNaN() to check for NaN safely',
            18: 'Empty arrays and objects are truthy, not falsy!'
          }}
        />

        <ExplanationBox type="warning" title="Golden Rule">
          Always use <code className="text-yellow-400">===</code> (strict equality) instead of <code className="text-red-400">==</code> (loose equality).
          The loose equality operator performs type coercion which leads to unexpected results. 
          Most linters will warn you about using ==.
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* PRACTICE ACTIVITY with 5-Click Hidden Solution */}
      <div className="mt-8 p-6 bg-gradient-to-br from-slate-900/80 to-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
        {/* Activity Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Play className="w-5 h-5 text-purple-400" />
              Practice Activity: Type Detective
            </h3>
            <p className="text-slate-400 text-sm mt-1">Use typeof to identify types and identify falsy values</p>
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
                    className="text-purple-500/50 transition-all duration-300"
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
            <li>Use <code className="text-yellow-400">typeof</code> to check each mystery value and store results in variables</li>
            <li>Create a summary showing which values are <strong>falsy</strong> (convert to false)</li>
            <li>Use <code className="text-yellow-400">console.log()</code> to output all type checks</li>
            <li>Pay special attention to <code className="text-yellow-400">null</code> and <code className="text-yellow-400">NaN</code> - they're tricky!</li>
          </ol>
        </div>

        {/* Code Editor */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Code className="w-4 h-4 text-purple-400" />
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
            className="w-full h-64 p-4 bg-[#0d1117] text-slate-300 font-mono text-sm rounded-xl border border-slate-700 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none transition-all"
            spellCheck={false}
          />
        </div>

        {/* Hints */}
        <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-xs font-semibold text-amber-400 mb-2">💡 Hints:</p>
          <ul className="space-y-1">
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Use <code>typeof mystery1</code> to check the type of each value
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              <code>"42"</code> is a string, but <code>42</code> is a number - typeof tells the difference!
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Use <code>Boolean(value)</code> or <code>!!value</code> to check if something is falsy
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              <code>null</code> and <code>[]</code> both have surprising typeof results!
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              NaN&apos;s type is &quot;number&quot; even though it stands for &quot;Not a Number&quot;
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
              <code className="text-sm text-green-300 font-mono">{`// Exercise: Type Detective
// Given the following values, use typeof to find their types

let mystery1 = "42";
let mystery2 = 42;
let mystery3 = true;
let mystery4 = null;
let mystery5 = undefined;
let mystery6 = {};
let mystery7 = [];
let mystery8 = NaN;

// Use typeof to check each value and store results
let type1 = typeof mystery1;  // "string"
let type2 = typeof mystery2;  // "number"
let type3 = typeof mystery3;  // "boolean"
let type4 = typeof mystery4;  // "object" (bug!)
let type5 = typeof mystery5;  // "undefined"
let type6 = typeof mystery6;  // "object"
let type7 = typeof mystery7;  // "object" (arrays are objects!)
let type8 = typeof mystery8;  // "number" (NaN is a number!)

// Create a summary of which ones are "falsy"
let falsyValues = [];
if (!mystery1) falsyValues.push("mystery1");
if (!mystery2) falsyValues.push("mystery2");
if (!mystery3) falsyValues.push("mystery3");
if (!mystery4) falsyValues.push("mystery4");  // null is falsy
if (!mystery5) falsyValues.push("mystery5");  // undefined is falsy
if (!mystery6) falsyValues.push("mystery6");
if (!mystery7) falsyValues.push("mystery7");
if (!mystery8) falsyValues.push("mystery8");  // NaN is falsy

// Output all the type checks
console.log("=== Type Check Results ===");
console.log("mystery1 ('42'):", type1);
console.log("mystery2 (42):", type2);
console.log("mystery3 (true):", type3);
console.log("mystery4 (null):", type4, "(this is a bug!)");
console.log("mystery5 (undefined):", type5);
console.log("mystery6 ({}):", type6);
console.log("mystery7 ([]):", type7, "(arrays are objects!)");
console.log("mystery8 (NaN):", type8, "(NaN is type number!)");

console.log("\\n=== Falsy Values ===");
console.log("Falsy values:", falsyValues);
console.log("Expected: null, undefined, NaN");`}</code>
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
            className="flex-1 py-2.5 px-4 bg-purple-600 hover:bg-purple-500 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-purple-600/20"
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
      <div className="p-6 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl border border-purple-500/20">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <ArrowRight className="w-5 h-5 text-purple-400" />
          Quick Reference
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-yellow-400 font-mono text-sm">typeof x</code>
            <p className="text-xs text-slate-400 mt-2">Returns the type as a string</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-blue-400 font-mono text-sm">Number(x)</code>
            <p className="text-xs text-slate-400 mt-2">Convert to number</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-green-400 font-mono text-sm">String(x)</code>
            <p className="text-xs text-slate-400 mt-2">Convert to string</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-purple-400 font-mono text-sm">Boolean(x)</code>
            <p className="text-xs text-slate-400 mt-2">Convert to boolean</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-red-400 font-mono text-sm">Number.isNaN(x)</code>
            <p className="text-xs text-slate-400 mt-2">Properly check for NaN</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-cyan-400 font-mono text-sm">Array.isArray(x)</code>
            <p className="text-xs text-slate-400 mt-2">Check if value is array</p>
          </div>
        </div>
      </div>

      {/* Quiz */}
      <Quiz
        question="What does typeof null return?"
        options={['"null"', '"undefined"', '"object"', '"number"']}
        correctAnswer={2}
        explanation='typeof null returns "object" - this is a well-known bug in JavaScript that has existed since the beginning for historical reasons. null is actually a primitive value, not an object.'
      />

      <Quiz
        question="Which of these values is NOT falsy?"
        options={['0', '"" (empty string)', '[] (empty array)', 'null']}
        correctAnswer={2}
        explanation="Empty arrays [] are truthy in JavaScript! The 6 falsy values are: false, 0, -0, 0n, '', null, undefined, and NaN. Empty arrays and objects are truthy because they are objects."
      />

      <Quiz
        question='What is the result of: "5" + 3?'
        options={['8', '"53"', '"8"', 'NaN']}
        correctAnswer={1}
        explanation='The + operator triggers string concatenation when one operand is a string. "5" + 3 becomes "5" + "3" which results in "53". Use Number("5") + 3 or +"5" + 3 to get 8.'
      />
    </div>
  );
};

export default DataTypes;