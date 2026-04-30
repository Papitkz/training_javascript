import { useState, useCallback } from 'react';
import { CodeBlock, ExplanationBox } from '@/components/CodeBlock';
import { Variable, AlertCircle, CheckCircle, Play, Lock, Unlock, Sparkles, Eye, EyeOff, RotateCcw, CheckCircle2, XCircle, Lightbulb, Code, ArrowRight, Zap, BookOpen } from 'lucide-react';
import { Quiz } from '@/components/Activity';

export const Variables = () => {
  // Activity state for 5-click reveal
  const [userCode, setUserCode] = useState(`// Create a user profile card
// Declare variables for the user's information



// Calculate the user's age this year
// Hint: Current year - birth year



// Create a summary string



// Output all the information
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
      code.includes('const') &&
      code.includes('console.log') &&
      (code.includes('2024') || code.includes('2025')) &&
      (code.includes('userName') || code.includes('name') || code.includes('firstName'));

    setResult({
      success: isValid,
      message: isValid 
        ? '🎉 Excellent work! You\'ve correctly declared variables and used both let and const!' 
        : '❌ Not quite right. Make sure to use let for changing values, const for constants, and console.log to output!'
    });
  };

  const resetActivity = () => {
    setUserCode(`// Create a user profile card
// Declare variables for the user's information



// Calculate the user's age this year
// Hint: Current year - birth year



// Create a summary string



// Output all the information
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
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
          <Variable className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Variables</h1>
          <p className="text-slate-400">Containers that store values in JavaScript</p>
        </div>
      </div>

      {/* What are Variables */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">1</div>
          <h2 className="text-xl font-bold text-white">What are Variables?</h2>
        </div>
        
        <p className="text-slate-300 mb-4 leading-relaxed">
          Variables are containers that store values. Think of them as labeled boxes where you can keep 
          data that you want to use later in your program. You start by declaring a variable with 
          the <code className="text-yellow-400">let</code> or <code className="text-yellow-400">var</code> keyword.
        </p>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-6">
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-400" />
            Real-World Analogy
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4 text-center">
              <div className="text-3xl mb-2">📦</div>
              <p className="text-sm text-slate-300"><strong className="text-white">Box</strong> = Variable</p>
              <p className="text-xs text-slate-500 mt-1">The container itself</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 text-center">
              <div className="text-3xl mb-2">🏷️</div>
              <p className="text-sm text-slate-300"><strong className="text-white">Label</strong> = Variable Name</p>
              <p className="text-xs text-slate-500 mt-1">How you identify it</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 text-center">
              <div className="text-3xl mb-2">🎁</div>
              <p className="text-sm text-slate-300"><strong className="text-white">Content</strong> = Value</p>
              <p className="text-xs text-slate-500 mt-1">What's stored inside</p>
            </div>
          </div>
        </div>

        <CodeBlock
          filename="variables.js"
          code={`// Declaring a variable
let myVariable;

// Or using var (older way)
var myVariable;

// Declaring and assigning in one line
let myVariable = 'Bob';

// You can store different types of data
let name = 'Alice';        // String (text)
let age = 25;              // Number
let isStudent = true;      // Boolean
let hobbies = ['coding', 'reading'];  // Array
let address = {            // Object
  city: 'New York',
  country: 'USA'
};`}
          explanations={{
            2: 'let declares a variable that can be changed later',
            5: 'var is the older way to declare variables (generally avoid using it)',
            8: 'You can declare and assign a value in the same line',
            11: 'Strings are text values wrapped in quotes',
            12: 'Numbers don\'t need quotes',
            13: 'Booleans are true or false',
            14: 'Arrays store multiple values in a list',
            15: 'Objects store key-value pairs'
          }}
        />

        <ExplanationBox type="info" title="Semicolons">
          A semicolon at the end of a line indicates where a statement ends. 
          It is only required when you need to separate statements on a single line. 
          JavaScript has automatic semicolon insertion, but it's good practice to include them.
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Declaring and Using Variables */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">2</div>
          <h2 className="text-xl font-bold text-white">Declaring and Using Variables</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          After declaring a variable, you can give it a value and retrieve that value later:
        </p>

        <CodeBlock
          filename="using-variables.js"
          code={`// Declare a variable
let myVariable;

// Assign a value
myVariable = 'Bob';

// Retrieve the value
console.log(myVariable);
// Output: 'Bob'

// Change the value later
myVariable = 'Steve';
console.log(myVariable);
// Output: 'Steve'

// You can also use variables in expressions
let greeting = 'Hello, ' + myVariable + '!';
console.log(greeting);
// Output: 'Hello, Steve!'`}
          highlightLines={[4, 8, 9, 12, 13, 16, 17]}
          explanations={{
            4: 'Assign the string "Bob" to the variable',
            8: 'console.log() outputs the current value of the variable',
            9: 'The output will be: Bob',
            12: 'Variables declared with let can be reassigned',
            13: 'The output will now be: Steve',
            16: 'Variables can be combined with strings using the + operator',
            17: 'The output will be: Hello, Steve!'
          }}
        />

        <CodeBlock
          filename="variable-expressions.js"
          code={`// Variables in calculations
let price = 10;
let quantity = 5;
let total = price * quantity;

console.log(total);  // Output: 50

// Variables can reference other variables
let firstName = 'John';
let lastName = 'Doe';
let fullName = firstName + ' ' + lastName;

console.log(fullName);  // Output: 'John Doe'

// Update a variable based on its current value
let score = 0;
score = score + 10;     // Add 10
console.log(score);     // Output: 10

score += 20;            // Shorthand for score = score + 20
console.log(score);     // Output: 30`}
          highlightLines={[4, 10, 16, 19]}
          explanations={{
            4: 'total stores the result of multiplying price and quantity',
            10: 'fullName combines firstName, a space, and lastName',
            16: 'You can update a variable using its current value',
            19: '+= is shorthand for "add and assign"'
          }}
        />

        <ExplanationBox type="warning" title="Case Sensitivity">
          JavaScript is case sensitive! This means <code className="text-yellow-400">myVariable</code> is 
          NOT the same as <code className="text-yellow-400">myvariable</code> or 
          <code className="text-yellow-400">MyVariable</code>. If you have problems in your code, check the case!
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Variable Naming Rules */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">3</div>
          <h2 className="text-xl font-bold text-white">Variable Naming Rules</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          The general rules for constructing names for variables (unique identifiers) are:
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <h3 className="font-semibold text-green-400">Valid Names</h3>
            </div>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><code className="text-green-400">userName</code> - letters only</li>
              <li><code className="text-green-400">user123</code> - letters and numbers</li>
              <li><code className="text-green-400">_private</code> - starts with underscore</li>
              <li><code className="text-green-400">$price</code> - starts with dollar sign</li>
              <li><code className="text-green-400">camelCase</code> - common convention</li>
            </ul>
          </div>
          
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-red-400" />
              <h3 className="font-semibold text-red-400">Invalid Names</h3>
            </div>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><code className="text-red-400">1a</code> - cannot start with a digit</li>
              <li><code className="text-red-400">let</code> - reserved keyword</li>
              <li><code className="text-red-400">my-name</code> - hyphens aren't allowed</li>
              <li><code className="text-red-400">my name</code> - spaces aren't allowed</li>
              <li><code className="text-red-400">@user</code> - special chars not allowed</li>
            </ul>
          </div>
        </div>

        <CodeBlock
          filename="naming-examples.js"
          code={`// ❌ Invalid variable names
let 1a;           // Cannot start with a digit
let let;          // 'let' is a reserved keyword
let my-name;      // Hyphens aren't allowed
let my name;      // Spaces aren't allowed

// ✅ Valid variable names
let userName;     // camelCase (recommended)
let user123;      // Can contain numbers
let _private;     // Can start with underscore
let $price;       // Can start with dollar sign
let MAX_SIZE;     // UPPER_CASE for constants`}
        />

        <ExplanationBox type="info" title="JavaScript Reserved Words">
          These words have special meaning in JavaScript and cannot be used as variable names:
          <div className="flex flex-wrap gap-2 mt-3">
            {['let', 'const', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'class', 'new', 'this', 'try', 'catch', 'true', 'false', 'null', 'undefined', 'typeof', 'instanceof'].map(word => (
              <span key={word} className="px-2 py-1 bg-red-500/10 border border-red-500/20 rounded text-xs text-red-400 font-mono">{word}</span>
            ))}
          </div>
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Good Naming Practices */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">4</div>
          <h2 className="text-xl font-bold text-white">Good Naming Practices</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Variable naming is one of the most important skills in programming. 
          A quick glance at variable names can reveal which code was written by a beginner versus an experienced developer.
        </p>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-6">
          <h3 className="font-semibold text-white mb-4">Best Practices:</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-slate-300">
              <span className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-green-400 text-xs">✓</span>
              </span>
              <span>Use <strong className="text-white">human-readable</strong> names like <code className="text-yellow-400">userName</code> or <code className="text-yellow-400">shoppingCart</code></span>
            </li>
            <li className="flex items-start gap-3 text-slate-300">
              <span className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-green-400 text-xs">✓</span>
              </span>
              <span>Stay away from <strong className="text-white">abbreviations</strong> or short names like <code className="text-red-400">a</code>, <code className="text-red-400">b</code>, <code className="text-red-400">c</code></span>
            </li>
            <li className="flex items-start gap-3 text-slate-300">
              <span className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-green-400 text-xs">✓</span>
              </span>
              <span>Make names <strong className="text-white">maximally descriptive</strong> and concise</span>
            </li>
            <li className="flex items-start gap-3 text-slate-300">
              <span className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-red-400 text-xs">✗</span>
              </span>
              <span>Avoid generic names like <code className="text-red-400">data</code> or <code className="text-red-400">value</code> - they say nothing!</span>
            </li>
          </ul>
        </div>

        <CodeBlock
          filename="good-vs-bad-names.js"
          code={`// ❌ Bad variable names
let x = 'John';           // What is x?
let y = 25;               // What does y represent?
let d = new Date();       // d is not descriptive
let data = fetchUser();   // Too generic

// ✅ Good variable names
let userName = 'John';    // Clear and descriptive
let userAge = 25;         // Tells us what the number represents
let currentDate = new Date();  // Self-explanatory
let userData = fetchUser();    // Specifies what kind of data`}
        />

        <ExplanationBox type="tip" title="Naming Conventions">
          <div className="mt-3 space-y-3">
            <div>
              <h4 className="text-sm font-semibold text-blue-400 mb-1">camelCase (for variables & functions):</h4>
              <code className="text-sm text-slate-300">userName, shoppingCart, getTotalPrice</code>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-purple-400 mb-1">UPPER_SNAKE_CASE (for constants):</h4>
              <code className="text-sm text-slate-300">MAX_SIZE, API_URL, PI</code>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-green-400 mb-1">PascalCase (for classes/constructors):</h4>
              <code className="text-sm text-slate-300">UserModel, ShoppingCart, DatabaseConnection</code>
            </div>
          </div>
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Constants */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">5</div>
          <h2 className="text-xl font-bold text-white">Constants</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          To declare a constant (unchanging) variable, use <code className="text-yellow-400">const</code> instead of <code className="text-yellow-400">let</code>. 
          Constants cannot be reassigned after they are declared.
        </p>

        <CodeBlock
          filename="constants.js"
          code={`// Declaring a constant
const PI = 3.1416;

// Trying to reassign will cause an error
PI = 3;  // ❌ Error! Can't reassign the constant!

// Constants must be initialized when declared
const MAX_USERS;  // ❌ Error! Missing initializer

// Good use cases for constants
const API_URL = 'https://api.example.com';
const MAX_LOGIN_ATTEMPTS = 3;
const COMPANY_NAME = 'Acme Corp';

// Constants in action
const MAX_SCORE = 100;
let playerScore = 85;

if (playerScore > MAX_SCORE) {
  console.log('Invalid score!');
} else {
  console.log('Score: ' + playerScore + '/' + MAX_SCORE);
}
// Output: Score: 85/100`}
          highlightLines={[4, 7, 14, 15, 16, 17, 18, 19, 20]}
          explanations={{
            4: 'This will throw an error - constants cannot be reassigned',
            7: 'Constants must be assigned a value when declared',
            15: 'Constants can be used in conditions',
            20: 'Output shows the score compared to the maximum'
          }}
        />

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 mb-6">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            const vs let vs var Comparison
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Feature</th>
                  <th className="text-center py-3 px-4 text-red-400 font-medium">var</th>
                  <th className="text-center py-3 px-4 text-blue-400 font-medium">let</th>
                  <th className="text-center py-3 px-4 text-green-400 font-medium">const</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800">
                  <td className="py-3 px-4">Can be reassigned</td>
                  <td className="py-3 px-4 text-center">✅ Yes</td>
                  <td className="py-3 px-4 text-center">✅ Yes</td>
                  <td className="py-3 px-4 text-center">❌ No</td>
                </tr>
                <tr className="border-b border-slate-800">
                  <td className="py-3 px-4">Scope</td>
                  <td className="py-3 px-4 text-center text-xs">Function</td>
                  <td className="py-3 px-4 text-center text-xs">Block</td>
                  <td className="py-3 px-4 text-center text-xs">Block</td>
                </tr>
                <tr className="border-b border-slate-800">
                  <td className="py-3 px-4">Hoisted</td>
                  <td className="py-3 px-4 text-center">✅ Yes</td>
                  <td className="py-3 px-4 text-center">❌ No</td>
                  <td className="py-3 px-4 text-center">❌ No</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Recommendation</td>
                  <td className="py-3 px-4 text-center text-red-400">Avoid</td>
                  <td className="py-3 px-4 text-center text-yellow-400">When needed</td>
                  <td className="py-3 px-4 text-center text-green-400">Default</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <ExplanationBox type="tip" title="When to use const vs let">
          <ul className="space-y-2 mt-2 text-sm">
            <li>Use <code className="text-yellow-400">const</code> by default for values that won't change</li>
            <li>Use <code className="text-yellow-400">let</code> only when you know the value will be reassigned</li>
            <li>This makes your code more predictable and prevents accidental changes</li>
            <li>Avoid <code className="text-red-400">var</code> in modern JavaScript - it has confusing scoping rules</li>
          </ul>
        </ExplanationBox>
      </section>

      <div className="section-divider" />

      {/* Variable Scope */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">6</div>
          <h2 className="text-xl font-bold text-white">Variable Scope</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Scope determines where variables can be accessed. <code className="text-yellow-400">let</code> and <code className="text-yellow-400">const</code> are <strong className="text-white">block-scoped</strong>, meaning they only exist within the curly braces <code className="text-yellow-400">{}</code> where they're declared.
        </p>

        <CodeBlock
          filename="scope.js"
          code={`// Global scope - accessible everywhere
const globalVar = 'I am global';

function exampleFunction() {
  // Function scope - accessible within function
  let functionVar = 'I am in the function';
  
  console.log(globalVar);   // ✅ Works!
  console.log(functionVar); // ✅ Works!
  
  if (true) {
    // Block scope - only within this if block
    let blockVar = 'I am in the block';
    const alsoBlockVar = 'Me too';
    
    console.log(functionVar); // ✅ Works! (parent scope)
    console.log(blockVar);    // ✅ Works! (current scope)
  }
  
  console.log(blockVar); // ❌ Error! Not accessible here
}

console.log(functionVar); // ❌ Error! Not accessible outside function`}
          highlightLines={[2, 6, 13, 14, 20, 22]}
          explanations={{
            2: 'globalVar can be accessed anywhere in the code',
            6: 'functionVar exists only inside this function',
            13: 'blockVar only exists inside the if block',
            14: 'alsoBlockVar is also block-scoped',
            20: 'Error! blockVar doesn\'t exist outside the if block',
            22: 'Error! functionVar doesn\'t exist outside the function'
          }}
        />

        <CodeBlock
          filename="scope-mistakes.js"
          code={`// ❌ Common mistake - using var
for (var i = 0; i < 3; i++) {
  setTimeout(function() {
    console.log(i);  // All output: 3, 3, 3
  }, 100);
}
// var is function-scoped, so 'i' is shared!

// ✅ Correct - using let
for (let j = 0; j < 3; j++) {
  setTimeout(function() {
    console.log(j);  // Output: 0, 1, 2
  }, 100);
}
// let is block-scoped, so each iteration has its own 'j'!`}
          highlightLines={[2, 3, 4, 9, 10, 11]}
          explanations={{
            3: 'var i is shared across all iterations, so all callbacks see the final value',
            10: 'let j creates a new variable for each loop iteration'
          }}
        />
      </section>

      <div className="section-divider" />

      {/* Practical Examples */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="step-indicator">7</div>
          <h2 className="text-xl font-bold text-white">Practical Examples</h2>
        </div>
        
        <p className="text-slate-300 mb-4">
          Let's see how variables are used in real-world scenarios:
        </p>

        <CodeBlock
          filename="shopping-cart.js"
          code={`// Shopping Cart Example
const TAX_RATE = 0.08;  // 8% tax rate (constant)

let cartItems = ['T-Shirt', 'Jeans', 'Socks'];
let prices = [15.99, 49.99, 8.99];
let subtotal = 0;

// Calculate subtotal
for (let i = 0; i < prices.length; i++) {
  subtotal += prices[i];
}

// Calculate tax and total
let tax = subtotal * TAX_RATE;
let total = subtotal + tax;

console.log('Subtotal: $' + subtotal.toFixed(2));
console.log('Tax: $' + tax.toFixed(2));
console.log('Total: $' + total.toFixed(2));
// Output:
// Subtotal: $74.97
// Tax: $6.00
// Total: $80.97`}
          highlightLines={[2, 9, 10, 13, 14]}
          explanations={{
            2: 'TAX_RATE is a constant - tax rate shouldn\'t change during checkout',
            9: 'Loop through prices to calculate subtotal',
            10: '+= adds each price to the running total',
            13: 'Calculate tax using the constant rate',
            14: 'Final total is subtotal plus tax'
          }}
        />

        <CodeBlock
          filename="user-profile.js"
          code={`// User Profile Example
const CURRENT_YEAR = 2025;

// User information (using let because profile can be updated)
let userName = 'Alice Johnson';
let userEmail = 'alice@example.com';
let birthYear = 1995;
let isLoggedIn = false;

// Calculated values
let userAge = CURRENT_YEAR - birthYear;
let isAdult = userAge >= 18;

// Update state
isLoggedIn = true;
userEmail = 'alice.newemail@example.com';

// Display profile
console.log('Name: ' + userName);
console.log('Email: ' + userEmail);
console.log('Age: ' + userAge);
console.log('Adult: ' + isAdult);
console.log('Logged in: ' + isLoggedIn);
// Output:
// Name: Alice Johnson
// Email: alice.newemail@example.com
// Age: 30
// Adult: true
// Logged in: true`}
          highlightLines={[2, 5, 6, 7, 8, 11, 12, 15, 16]}
          explanations={{
            2: 'Current year as a constant (won\'t change during execution)',
            11: 'Age is calculated, not stored directly',
            12: 'isAdult is a boolean derived from age',
            15: 'isLoggedIn and userEmail can be updated'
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
              <Play className="w-5 h-5 text-blue-400" />
              Practice Activity: Create a User Profile Card
            </h3>
            <p className="text-slate-400 text-sm mt-1">Practice declaring variables and using const vs let correctly</p>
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
                    className="text-blue-500/50 transition-all duration-300"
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
            <li>Declare a <code className="text-yellow-400">const</code> called <code>CURRENT_YEAR</code> and set it to <code>2025</code></li>
            <li>Declare <code className="text-yellow-400">let</code> variables for: userName (your name), birthYear (any year), and city</li>
            <li>Calculate the user's age by subtracting birthYear from CURRENT_YEAR</li>
            <li>Create a summary string like <code>"Name lives in City and is X years old"</code></li>
            <li>Use <code className="text-yellow-400">console.log()</code> to output all the information</li>
          </ol>
        </div>

        {/* Code Editor */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Code className="w-4 h-4 text-blue-400" />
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
            className="w-full h-56 p-4 bg-[#0d1117] text-slate-300 font-mono text-sm rounded-xl border border-slate-700 focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none transition-all"
            spellCheck={false}
          />
        </div>

        {/* Hints */}
        <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-xs font-semibold text-amber-400 mb-2">💡 Hints:</p>
          <ul className="space-y-1">
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Use <code>const</code> for CURRENT_YEAR since it won't change
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Use <code>let</code> for user data since it might be updated later
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Combine strings with <code>+</code> operator: <code>'Hello ' + name</code>
            </li>
            <li className="text-xs text-slate-400 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              Remember to wrap text values in quotes: <code>'Alice'</code>
            </li>
          </ul>
        </div>

        {/* Hidden Solution - Only shown after 5 clicks */}
        <div 
          className={`
            overflow-hidden transition-all duration-500 ease-in-out mb-4
            ${showSolution ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}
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
              <code className="text-sm text-green-300 font-mono">{`// Create a user profile card
// Declare variables for the user's information
const CURRENT_YEAR = 2025;
let userName = 'Alice';
let birthYear = 1995;
let city = 'New York';

// Calculate the user's age this year
// Hint: Current year - birth year
let userAge = CURRENT_YEAR - birthYear;

// Create a summary string
let summary = userName + ' lives in ' + city + ' and is ' + userAge + ' years old';

// Output all the information
console.log('Name: ' + userName);
console.log('Birth Year: ' + birthYear);
console.log('City: ' + city);
console.log('Age: ' + userAge);
console.log(summary);`}</code>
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
            className="flex-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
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
      <div className="p-6 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-2xl border border-blue-500/20">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <ArrowRight className="w-5 h-5 text-blue-400" />
          Quick Reference
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-green-400 font-mono text-sm">const</code>
            <p className="text-xs text-slate-400 mt-2">Use for values that never change</p>
            <code className="text-xs text-slate-500 font-mono block mt-2">const PI = 3.14;</code>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-blue-400 font-mono text-sm">let</code>
            <p className="text-xs text-slate-400 mt-2">Use for values that will change</p>
            <code className="text-xs text-slate-500 font-mono block mt-2">let score = 0;</code>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <code className="text-red-400 font-mono text-sm">var</code>
            <p className="text-xs text-slate-400 mt-2">Old way - avoid using</p>
            <code className="text-xs text-slate-500 font-mono block mt-2">var old = true;</code>
          </div>
        </div>
      </div>

      {/* Quiz */}
      <Quiz
        question="Which keyword should you use to declare a variable that won't change?"
        options={['var', 'let', 'const', 'static']}
        correctAnswer={2}
        explanation="The 'const' keyword creates a constant that cannot be reassigned after declaration. Use it for values that should never change, like configuration values or mathematical constants."
      />

      {/* Second Quiz */}
      <Quiz
        question="What will be the output of this code?\n\nlet x = 10;\nif (true) {\n  let x = 20;\n  console.log(x);\n}\nconsole.log(x);"
        options={['20, 20', '10, 10', '20, 10', 'Error']}
        correctAnswer={2}
        explanation="The first console.log outputs 20 (the block-scoped x inside the if). The second outputs 10 (the outer x). let creates a new variable in each block scope, so the inner x doesn't affect the outer x."
      />
    </div>
  );
};

export default Variables;