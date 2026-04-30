import { useState } from 'react';
import { CheckCircle, XCircle, Lightbulb, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ActivityProps {
  title: string;
  description: string;
  instructions: string[];
  initialCode: string;
  solution: string;
  validate?: (code: string) => boolean;
  hints?: string[];
}

export const Activity = ({
  title,
  description,
  instructions,
  initialCode,
  solution,
  validate,
  hints = []
}: ActivityProps) => {
  const [code, setCode] = useState(initialCode);
  const [showSolution, setShowSolution] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [result, setResult] = useState<'success' | 'error' | null>(null);
  const [hintIndex, setHintIndex] = useState(0);

  const checkCode = () => {
    if (validate) {
      const isValid = validate(code);
      setResult(isValid ? 'success' : 'error');
    } else {
      // Default validation: check if code is not empty and different from initial
      const isValid = code.trim() !== '' && code !== initialCode;
      setResult(isValid ? 'success' : 'error');
    }
  };

  const resetCode = () => {
    setCode(initialCode);
    setResult(null);
    setShowSolution(false);
  };

  const showNextHint = () => {
    if (hintIndex < hints.length) {
      setShowHints(true);
      setHintIndex(hintIndex + 1);
    }
  };

  return (
    <div className="activity-box my-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
          <Play className="w-5 h-5 text-yellow-400" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-yellow-400">{title}</h3>
          <p className="text-sm text-slate-400">{description}</p>
        </div>
      </div>

      <div className="bg-slate-900/50 rounded-lg p-4 mb-4">
        <h4 className="text-sm font-semibold text-slate-300 mb-2">Instructions:</h4>
        <ul className="space-y-1">
          {instructions.map((instruction, index) => (
            <li key={index} className="text-sm text-slate-400 flex items-start gap-2">
              <span className="text-yellow-400 mt-0.5">•</span>
              {instruction}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full h-64 bg-[#1a1a2e] text-slate-300 font-mono text-sm p-4 rounded-lg border border-slate-700 focus:border-yellow-500 focus:outline-none resize-none"
          spellCheck={false}
        />
        <div className="absolute top-2 right-2 flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={resetCode}
            className="bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <RotateCcw className="w-4 h-4 mr-1" />
            Reset
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-4">
        <Button
          onClick={checkCode}
          className="bg-yellow-500 hover:bg-yellow-400 text-black"
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          Check Answer
        </Button>
        {hints.length > 0 && (
          <Button
            variant="outline"
            onClick={showNextHint}
            disabled={hintIndex >= hints.length}
            className="border-amber-500/50 text-amber-400 hover:bg-amber-500/10"
          >
            <Lightbulb className="w-4 h-4 mr-2" />
            Hint {hintIndex > 0 ? `(${hintIndex}/${hints.length})` : ''}
          </Button>
        )}
        <Button
          variant="outline"
          onClick={() => setShowSolution(!showSolution)}
          className="border-blue-500/50 text-blue-400 hover:bg-blue-500/10"
        >
          {showSolution ? 'Hide' : 'Show'} Solution
        </Button>
      </div>

      {showHints && hintIndex > 0 && (
        <div className="mt-4 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-semibold text-amber-400">Hints:</span>
          </div>
          <ul className="space-y-1">
            {hints.slice(0, hintIndex).map((hint, index) => (
              <li key={index} className="text-sm text-slate-300 flex items-start gap-2">
                <span className="text-amber-400">{index + 1}.</span>
                {hint}
              </li>
            ))}
          </ul>
        </div>
      )}

      {result === 'success' && (
        <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center gap-3">
          <CheckCircle className="w-6 h-6 text-green-400" />
          <div>
            <p className="text-green-400 font-semibold">Excellent!</p>
            <p className="text-sm text-slate-400">Your code looks correct. Great job!</p>
          </div>
        </div>
      )}

      {result === 'error' && (
        <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-3">
          <XCircle className="w-6 h-6 text-red-400" />
          <div>
            <p className="text-red-400 font-semibold">Not quite right</p>
            <p className="text-sm text-slate-400">Review your code and try again. Use hints if needed!</p>
          </div>
        </div>
      )}

      {showSolution && (
        <div className="mt-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-semibold text-blue-400">Solution:</span>
          </div>
          <pre className="bg-[#1a1a2e] text-slate-300 font-mono text-sm p-4 rounded-lg border border-slate-700 overflow-x-auto">
            <code>{solution}</code>
          </pre>
        </div>
      )}
    </div>
  );
};

interface QuizProps {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const Quiz = ({ question, options, correctAnswer, explanation }: QuizProps) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (index: number) => {
    if (!showResult) {
      setSelected(index);
    }
  };

  const checkAnswer = () => {
    setShowResult(true);
  };

  const reset = () => {
    setSelected(null);
    setShowResult(false);
  };

  return (
    <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-6 my-6">
      <h4 className="text-lg font-semibold text-slate-200 mb-4">Quick Quiz</h4>
      <p className="text-slate-300 mb-4">{question}</p>

      <div className="space-y-2 mb-4">
        {options.map((option, index) => {
          let className = 'w-full text-left p-3 rounded-lg border transition-all ';
          
          if (showResult) {
            if (index === correctAnswer) {
              className += 'bg-green-500/20 border-green-500 text-green-400';
            } else if (index === selected && index !== correctAnswer) {
              className += 'bg-red-500/20 border-red-500 text-red-400';
            } else {
              className += 'bg-slate-800 border-slate-700 text-slate-400';
            }
          } else {
            className += selected === index
              ? 'bg-blue-500/20 border-blue-500 text-blue-400'
              : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700';
          }

          return (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              className={className}
              disabled={showResult}
            >
              <span className="inline-block w-6">{String.fromCharCode(65 + index)}.</span>
              {option}
            </button>
          );
        })}
      </div>

      {!showResult ? (
        <Button
          onClick={checkAnswer}
          disabled={selected === null}
          className="bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
        >
          Check Answer
        </Button>
      ) : (
        <div>
          <div className={`p-4 rounded-lg mb-4 ${
            selected === correctAnswer 
              ? 'bg-green-500/10 border border-green-500/30' 
              : 'bg-red-500/10 border border-red-500/30'
          }`}>
            <p className={`font-semibold ${
              selected === correctAnswer ? 'text-green-400' : 'text-red-400'
            }`}>
              {selected === correctAnswer ? 'Correct!' : 'Incorrect'}
            </p>
            <p className="text-sm text-slate-400 mt-1">{explanation}</p>
          </div>
          <Button
            onClick={reset}
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-800"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </div>
      )}
    </div>
  );
};

export default Activity;
