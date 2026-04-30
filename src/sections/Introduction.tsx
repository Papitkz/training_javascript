import { useState, useCallback } from 'react';
import { CodeBlock, ExplanationBox } from '@/components/CodeBlock';
import { Quiz } from '@/components/Activity';
import { 
  BookOpen, Target, Zap, Lock, Unlock, Sparkles, Eye, EyeOff, 
  RotateCcw, CheckCircle2, XCircle, Lightbulb, History, Rocket, 
 Users, ArrowRight, Play, Code, Database, Globe, Cpu,
  ChevronDown, Star, Terminal, Layers, Calendar, Flame, 
} from 'lucide-react';

export const Introduction = () => {
  // Activity state for 5-click reveal
  const [userCode, setUserCode] = useState(`// Your first task: Write "Hello, World!" in JavaScript
// Write your code below:

`);
  const [showSolution, setShowSolution] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showUnlockAnimation, setShowUnlockAnimation] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);
  const [showHistory, setShowHistory] = useState(false);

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
    const code = userCode.toLowerCase();
    const isValid = code.includes('console.log') && code.includes('hello');

    setResult({
      success: isValid,
      message: isValid 
        ? '🎉 Correct! console.log() is how we output text in JavaScript!' 
        : '❌ Not quite. Try using console.log() to print "Hello, World!"'
    });
  };

  const resetActivity = () => {
    setUserCode(`// Your first task: Write "Hello, World!" in JavaScript
// Write your code below:

`);
    setResult(null);
    setShowSolution(false);
    setClickCount(0);
  };

  const unlockProgress = Math.min(clickCount / 5, 1);

  const scrollToContent = () => {
    document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' });
  };

  const historyEvents = [
    {
      year: '1995',
      title: 'The Birth',
      icon: <Rocket className="w-5 h-5" />,
      description: 'Brendan Eich creates JavaScript in just 10 days at Netscape. Originally called "Mocha", then "LiveScript", finally renamed to ride Java\'s popularity wave.',
      highlight: 'Created in 10 days!'
    },
    {
      year: '1996',
      title: 'Browser Wars Begin',
      icon: <Globe className="w-5 h-5" />,
      description: 'Microsoft releases JScript for Internet Explorer 3.0, creating compatibility chaos that would plague developers for years.',
      highlight: 'Microsoft JScript'
    },
    {
      year: '1997',
      title: 'First Standard',
      icon: <BookOpen className="w-5 h-5" />,
      description: 'ECMAScript 1 (ES1) is standardized by ECMA International, establishing the first official specification for the language.',
      highlight: 'ECMAScript 1'
    },
    {
      year: '1999',
      title: 'ES3 - The Foundation',
      icon: <Code className="w-5 h-5" />,
      description: 'ECMAScript 3 introduces regular expressions, try/catch error handling, and better string methods. This version defined JavaScript for the next decade.',
      highlight: 'Major Features Added'
    },
    {
      year: '2005',
      title: 'AJAX Revolution',
      icon: <Zap className="w-5 h-5" />,
      description: 'Google\'s Gmail and Maps demonstrate that JavaScript can power desktop-like applications. The "Web 2.0" era begins.',
      highlight: 'Web 2.0 Era'
    },
    {
      year: '2008',
      title: 'V8 Engine',
      icon: <Cpu className="w-5 h-5" />,
      description: 'Google Chrome launches with the V8 engine, compiling JavaScript to native machine code and dramatically improving performance.',
      highlight: '10-100x Faster'
    },
    {
      year: '2009',
      title: 'Node.js & ES5',
      icon: <Terminal className="w-5 h-5" />,
      description: 'Ryan Dahl releases Node.js, bringing JavaScript to servers. ECMAScript 5 adds strict mode, JSON support, and array methods.',
      highlight: 'Server-Side JS'
    },
    {
      year: '2015',
      title: 'ES6 Modern Era',
      icon: <Star className="w-5 h-5" />,
      description: 'ECMAScript 2015 (ES6) revolutionizes the language with classes, modules, arrow functions, promises, and let/const declarations.',
      highlight: 'The Big Rewrite'
    },
    {
      year: '2024',
      title: '30 Years Strong',
      icon: <Calendar className="w-5 h-5" />,
      description: 'JavaScript turns 30, powering 97% of websites with annual ECMAScript releases, TypeScript adoption, and AI integration in tooling.',
      highlight: 'Still Evolving'
    }
  ];

  return (
    <div className="space-y-0">
      {/* HERO SECTION - Full Homepage Style */}
      <div className="relative min-h-[90vh] flex flex-col justify-center items-center overflow-hidden bg-[#0a0a0a]">
        {/* Animated Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        {/* Gradient Orbs - Yellow/Orange theme for JavaScript */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-yellow-500/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-amber-500/20 rounded-full blur-[100px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px]" />

        {/* Floating Code Snippets */}
        <div className="absolute top-32 left-10 hidden lg:block animate-bounce delay-700">
          <div className="bg-slate-800/80 backdrop-blur border border-slate-700 rounded-lg p-3 text-xs font-mono text-yellow-400 shadow-2xl">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <div className="w-2 h-2 rounded-full bg-yellow-500" />
              <div className="w-2 h-2 rounded-full bg-green-500" />
            </div>
            <p>const js = "awesome";</p>
            <p className="text-slate-500">// 1995 - Forever</p>
          </div>
        </div>

        <div className="absolute bottom-32 right-10 hidden lg:block animate-bounce delay-1000">
          <div className="bg-slate-800/80 backdrop-blur border border-slate-700 rounded-lg p-3 text-xs font-mono text-amber-400 shadow-2xl">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <div className="w-2 h-2 rounded-full bg-yellow-500" />
              <div className="w-2 h-2 rounded-full bg-green-500" />
            </div>
            <p>console.log("Hello, World!");</p>
            <p className="text-slate-500">// Your first code</p>
          </div>
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 mb-8 animate-fade-in">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-slate-300">The Language of the Web</span>
            <span className="px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 text-xs font-medium">v2026</span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 bg-clip-text text-transparent">
              JavaScript
            </span>
            <br />
            <span className="text-slate-400 font-light text-3xl md:text-4xl">Master the World's Most Popular</span>
            <br />
            <span className="text-white">Programming Language</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            From interactive websites to server applications, mobile apps to AI. 
            Learn the versatile language that powers the modern internet.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button 
              onClick={scrollToContent}
              className="group px-8 py-4 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-amber-400 text-black font-semibold rounded-xl transition-all duration-300 flex items-center gap-3 shadow-lg shadow-yellow-500/25 hover:shadow-yellow-500/40 hover:scale-105"
            >
              <Play className="w-5 h-5" />
              Start Learning
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button 
              onClick={() => setShowHistory(!showHistory)}
              className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white font-semibold rounded-xl border border-slate-700 hover:border-slate-600 transition-all duration-300 flex items-center gap-3"
            >
              <History className="w-5 h-5" />
              {showHistory ? 'Hide History' : 'Read History'}
            </button>
          </div>

          {/* Tech Stack Icons */}
          <div className="flex flex-wrap justify-center gap-8 opacity-60">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                <Code className="w-6 h-6 text-yellow-400" />
              </div>
              <span className="text-xs text-slate-500">JavaScript</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Globe className="w-6 h-6 text-blue-400" />
              </div>
              <span className="text-xs text-slate-500">Frontend</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                <Terminal className="w-6 h-6 text-green-400" />
              </div>
              <span className="text-xs text-slate-500">Node.js</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                <Database className="w-6 h-6 text-purple-400" />
              </div>
              <span className="text-xs text-slate-500">Full Stack</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-400" />
              </div>
              <span className="text-xs text-slate-500">Hot Frameworks</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button 
          onClick={scrollToContent}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-slate-500 hover:text-slate-300 transition-colors"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </div>

      {/* HISTORY SECTION - Collapsible */}
      {showHistory && (
        <div className="bg-slate-900/50 border-y border-slate-800 animate-in slide-in-from-top-4">
          <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="flex items-center gap-3 mb-8">
              <History className="w-6 h-6 text-amber-400" />
              <h2 className="text-2xl font-bold text-white">The Epic History of JavaScript</h2>
              <button 
                onClick={() => setShowHistory(false)}
                className="ml-auto text-sm text-slate-500 hover:text-slate-300"
              >
                Close
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                {historyEvents.slice(0, 5).map((event) => (
                  <div key={event.year} className="flex gap-4 group">
                    <div className="flex-shrink-0 w-16 text-center">
                      <span className="text-sm font-bold text-yellow-400 bg-yellow-500/10 px-3 py-1 rounded-full">{event.year}</span>
                    </div>
                    <div className="pb-6 border-l-2 border-slate-800 pl-4 group-hover:border-yellow-500/50 transition-colors">
                      <h4 className="font-semibold text-white mb-1 flex items-center gap-2">
                        {event.icon}
                        {event.title}
                      </h4>
                      <p className="text-sm text-slate-400">{event.description}</p>
                      <span className="inline-block mt-2 text-xs text-yellow-400 bg-yellow-500/10 px-2 py-0.5 rounded">{event.highlight}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                {historyEvents.slice(5).map((event) => (
                  <div key={event.year} className="flex gap-4 group">
                    <div className="flex-shrink-0 w-16 text-center">
                      <span className="text-sm font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full">{event.year}</span>
                    </div>
                    <div className="pb-6 border-l-2 border-slate-800 pl-4 group-hover:border-amber-500/50 transition-colors">
                      <h4 className="font-semibold text-white mb-1 flex items-center gap-2">
                        {event.icon}
                        {event.title}
                      </h4>
                      <p className="text-sm text-slate-400">{event.description}</p>
                      <span className="inline-block mt-2 text-xs text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">{event.highlight}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <ExplanationBox type="info" title="Why the name 'JavaScript'?" className="mt-8">
              <div className="grid md:grid-cols-3 gap-4 mt-3">
                <div className="bg-slate-800/50 p-4 rounded-lg">
                  <Rocket className="w-5 h-5 text-yellow-400 mb-2" />
                  <h4 className="font-semibold text-white text-sm mb-1">Marketing Strategy</h4>
                  <p className="text-xs text-slate-400">Netscape chose the name to ride the coattails of Java's popularity in 1995, despite the languages being completely different.</p>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-lg">
                  <Code className="w-5 h-5 text-amber-400 mb-2" />
                  <h4 className="font-semibold text-white text-sm mb-1">Not Related to Java</h4>
                  <p className="text-xs text-slate-400">JavaScript has almost nothing in common with Java. The syntax looks similar, but the design philosophy is fundamentally different.</p>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-lg">
                  <Users className="w-5 h-5 text-orange-400 mb-2" />
                  <h4 className="font-semibold text-white text-sm mb-1">Original Names</h4>
                  <p className="text-xs text-slate-400">It was originally called "Mocha" (May 1995), then "LiveScript" (September 1995), before becoming "JavaScript" in December 1995.</p>
                </div>
              </div>
            </ExplanationBox>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <div id="main-content" className="max-w-6xl mx-auto px-4 py-16 space-y-16">
        
        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 text-center hover:border-yellow-500/30 transition-colors">
            <div className="text-3xl font-bold text-yellow-400 mb-1">97%</div>
            <div className="text-sm text-slate-500">Websites Use It</div>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 text-center hover:border-amber-500/30 transition-colors">
            <div className="text-3xl font-bold text-amber-400 mb-1">30</div>
            <div className="text-sm text-slate-500">Years Strong</div>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 text-center hover:border-orange-500/30 transition-colors">
            <div className="text-3xl font-bold text-orange-400 mb-1">#1</div>
            <div className="text-sm text-slate-500">Most Popular</div>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 text-center hover:border-red-500/30 transition-colors">
            <div className="text-3xl font-bold text-red-400 mb-1">10 Days</div>
            <div className="text-sm text-slate-500">To Create</div>
          </div>
        </div>

        {/* What is JavaScript */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Target className="w-6 h-6 text-yellow-400" />
            <h2 className="text-3xl font-bold text-white">What is JavaScript?</h2>
          </div>
          
          <p className="text-slate-300 mb-6 leading-relaxed text-lg">
            JavaScript is a versatile programming language that can "make web pages alive." 
            It is the world's most popular programming language and is essential for modern web development.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="group bg-slate-900/50 border border-slate-800 hover:border-yellow-500/30 rounded-2xl p-6 transition-all duration-300 hover:transform hover:scale-[1.02]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-500/10 group-hover:bg-yellow-500/20 flex items-center justify-center flex-shrink-0 transition-colors">
                  <Code className="w-6 h-6 text-yellow-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-lg mb-2">Easy to Learn</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">JavaScript has a gentle learning curve, making it perfect for beginners while remaining powerful for experts.</p>
                </div>
              </div>
            </div>

            <div className="group bg-slate-900/50 border border-slate-800 hover:border-amber-500/30 rounded-2xl p-6 transition-all duration-300 hover:transform hover:scale-[1.02]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 group-hover:bg-amber-500/20 flex items-center justify-center flex-shrink-0 transition-colors">
                  <Star className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-lg mb-2">Most Popular</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">Used by millions of developers worldwide for web, mobile, desktop, and server applications.</p>
                </div>
              </div>
            </div>

            <div className="group bg-slate-900/50 border border-slate-800 hover:border-orange-500/30 rounded-2xl p-6 transition-all duration-300 hover:transform hover:scale-[1.02]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 group-hover:bg-orange-500/20 flex items-center justify-center flex-shrink-0 transition-colors">
                  <Zap className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-lg mb-2">Interactive</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">Create dynamic, interactive web experiences that respond to user actions in real-time.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Prerequisites */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <CheckCircle2 className="w-6 h-6 text-green-400" />
            <h2 className="text-3xl font-bold text-white">Prerequisites</h2>
          </div>
          
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8">
            <ExplanationBox type="info" title="Before You Start">
              <ul className="space-y-3 mt-4">
                <li className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg">
                  <span className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 text-sm font-bold">H</span>
                  <span className="text-slate-300"><strong className="text-white">HTML</strong> - Structure of web pages</span>
                </li>
                <li className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg">
                  <span className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm font-bold">C</span>
                  <span className="text-slate-300"><strong className="text-white">CSS</strong> - Styling and layout</span>
                </li>
              </ul>
              <p className="mt-4 text-sm text-slate-400">
                Don't worry if you're completely new to web development! You can still follow along, 
                and we'll explain concepts as we go.
              </p>
            </ExplanationBox>
          </div>
        </section>

        {/* Your First JavaScript */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="w-6 h-6 text-blue-400" />
            <h2 className="text-3xl font-bold text-white">Your First JavaScript</h2>
          </div>
          
          <p className="text-slate-300 mb-6 leading-relaxed">
            Let's start with a simple example. JavaScript can be embedded directly in HTML files 
            using the <code className="text-yellow-400">&lt;script&gt;</code> tag.
          </p>

          <CodeBlock
            filename="HelloWorld.html"
            code={`<!DOCTYPE HTML>
<html>
  <head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hello World</title>
  </head>
  <body>
    <p>Before the script...</p>

    <script>
      console.log('Hello, world!');
    </script>

    <p>After the script.</p>
  </body>
</html>`}
            highlightLines={[12, 13, 14]}
            explanations={{
              12: 'The <script> tag tells the browser this is JavaScript code',
              13: 'console.log() outputs text to the browser console',
              14: 'The closing </script> tag ends the JavaScript block'
            }}
          />

          <ExplanationBox type="tip" title="How to see the output">
            <ol className="list-decimal list-inside space-y-2 mt-2 text-sm">
              <li>Save the code above as <code className="text-yellow-400">HelloWorld.html</code></li>
              <li>Open it in any web browser</li>
              <li>Press <kbd className="bg-slate-700 px-2 py-0.5 rounded text-xs">F12</kbd> or right-click → "Inspect"</li>
              <li>Click the "Console" tab</li>
              <li>You should see "Hello, world!" displayed</li>
            </ol>
          </ExplanationBox>
        </section>

        {/* Where to Write JavaScript */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Layers className="w-6 h-6 text-purple-400" />
            <h2 className="text-3xl font-bold text-white">Where to Write JavaScript</h2>
          </div>
          
          <p className="text-slate-300 mb-6">
            There are three main ways to include JavaScript in your web pages:
          </p>

          <div className="space-y-6">
            {/* Inline */}
            <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-800 hover:border-yellow-500/30 transition-colors">
              <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-yellow-500/20 text-yellow-400 text-xs font-bold flex items-center justify-center">1</span>
                Internal JavaScript
              </h3>
              <p className="text-sm text-slate-400 mb-3">
                JavaScript code placed directly inside HTML <code className="text-yellow-400">&lt;script&gt;</code> tags.
              </p>
              <CodeBlock
                code={`<script>
  alert('Hello from internal JS!');
</script>`}
                showLineNumbers={false}
              />
            </div>

            {/* External */}
            <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-800 hover:border-amber-500/30 transition-colors">
              <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-amber-500/20 text-amber-400 text-xs font-bold flex items-center justify-center">2</span>
                External JavaScript (Recommended)
              </h3>
              <p className="text-sm text-slate-400 mb-3">
                JavaScript code in separate <code className="text-yellow-400">.js</code> files, linked to HTML.
              </p>
              <CodeBlock
                filename="index.html"
                code={`<script src="script.js"></script>`}
                showLineNumbers={false}
              />
              <CodeBlock
                filename="script.js"
                code={`alert('Hello from external JS!');`}
                showLineNumbers={false}
              />
            </div>

            {/* Console */}
            <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-800 hover:border-orange-500/30 transition-colors">
              <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-orange-500/20 text-orange-400 text-xs font-bold flex items-center justify-center">3</span>
                Browser Console
              </h3>
              <p className="text-sm text-slate-400 mb-3">
                Write and test JavaScript directly in the browser's developer console.
              </p>
              <ExplanationBox type="tip" title="Quick Testing">
                The console is perfect for quick experiments and debugging. 
                Press F12 → Console tab to try it out!
              </ExplanationBox>
            </div>
          </div>
        </section>

        {/* PRACTICE ACTIVITY with 5-Click Hidden Solution */}
        <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm overflow-hidden">
          {/* Activity Header */}
          <div className="p-6 border-b border-slate-700/50">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-500 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Your First Code Challenge</h3>
                  <p className="text-slate-400 text-sm">Write your first JavaScript program</p>
                </div>
              </div>

              {/* Secret Unlock Icon - Click 5 times to reveal solution */}
              <div className="relative">
                <button
                  onClick={handleSecretClick}
                  className={`
                    p-3 rounded-xl transition-all duration-300 relative overflow-hidden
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
                        className="text-yellow-500/50 transition-all duration-300"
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
          </div>

          <div className="p-6">
            {/* Instructions */}
            <div className="mb-6 p-4 bg-slate-800/50 rounded-xl border border-slate-700/30">
              <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                Instructions:
              </h4>
              <ol className="list-decimal list-inside space-y-2 text-sm text-slate-400">
                <li>Open your browser console (F12 → Console)</li>
                <li>Or use the code editor below</li>
                <li>Write code to print "Hello, World!" to the console</li>
                <li>Use the console.log() function</li>
              </ol>
            </div>

            {/* Code Editor */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Terminal className="w-4 h-4" />
                  Your Answer:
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
                className="w-full h-32 p-4 bg-[#0d1117] text-slate-300 font-mono text-sm rounded-xl border border-slate-700 focus:border-yellow-500/50 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 resize-none transition-all"
                spellCheck={false}
              />
            </div>

            {/* Hints */}
            <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
              <p className="text-xs font-semibold text-amber-400 mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Hints:
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400">Use console.log()</span>
                <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400">Wrap text in quotes</span>
                <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400">End with semicolon</span>
              </div>
            </div>

            {/* Hidden Solution - Only shown after 5 clicks */}
            <div 
              className={`
                overflow-hidden transition-all duration-500 ease-in-out mb-6
                ${showSolution ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'}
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
                  <code className="text-sm text-green-300 font-mono">console.log("Hello, World!");</code>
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
                className="flex-1 py-3 px-6 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-amber-400 text-black font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/20 hover:shadow-yellow-500/30 hover:scale-[1.02]"
              >
                <CheckCircle2 className="w-5 h-5" />
                Check My Solution
              </button>

              {/* Alternative unlock button */}
              {!showSolution && (
                <button
                  onClick={handleSecretClick}
                  className="py-3 px-6 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white font-semibold rounded-xl transition-all duration-200 flex items-center gap-2 border border-slate-700 hover:border-slate-600"
                >
                  <Lock className="w-5 h-5" />
                  <span className="text-sm">
                    {clickCount === 0 ? 'Need Help?' : clickCount + '/5'}
                  </span>
                </button>
              )}
            </div>

            {/* Result Message */}
            {result && (
              <div className={`
                mt-6 p-4 rounded-xl flex items-start gap-3 animate-in slide-in-from-top-2
                ${result.success ? 'bg-green-500/10 border border-green-500/30' : 'bg-red-500/10 border border-red-500/30'}
              `}>
                {result.success ? (
                  <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <p className={`text-sm font-semibold ${result.success ? 'text-green-400' : 'text-red-400'}`}>
                    {result.success ? 'Correct!' : 'Not Quite'}
                  </p>
                  <p className="text-sm text-slate-400 mt-1">{result.message}</p>
                </div>
              </div>
            )}

            {/* Secret hint */}
            {!showSolution && (
              <p className="mt-4 text-xs text-center text-slate-600">
                💡 Stuck? Try clicking the lock icon multiple times...
              </p>
            )}
          </div>
        </div>

        {/* Quick Quiz */}
        <div className="bg-gradient-to-r from-yellow-600/10 to-amber-600/10 border border-yellow-500/20 rounded-2xl p-8">
          <Quiz
            question="Which tag is used to include JavaScript in an HTML file?"
            options={['<js>', '<javascript>', '<script>', '<code>']}
            correctAnswer={2}
            explanation="The <script> tag is the correct HTML element for embedding JavaScript code. It can contain inline code or reference external files using the src attribute."
          />
        </div>

        {/* Footer CTA */}
        <div className="bg-gradient-to-r from-yellow-600/10 via-amber-600/10 to-orange-600/10 border border-slate-800 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-500 to-amber-500 flex items-center justify-center mx-auto mb-4">
            <Rocket className="w-8 h-8 text-black" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Ready to Master JavaScript?</h3>
          <p className="text-slate-400 mb-6 max-w-lg mx-auto">
            Join millions of developers who build the modern web with JavaScript. 
            Your journey from beginner to expert starts here.
          </p>
          <button 
            onClick={scrollToContent}
            className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl border border-slate-700 hover:border-slate-600 transition-all duration-300 inline-flex items-center gap-2"
          >
            <BookOpen className="w-5 h-5" />
            Start Learning
          </button>
        </div>
      </div>
    </div>
  );
};

export default Introduction;