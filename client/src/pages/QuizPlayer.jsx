import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ArrowRight,
  Trophy,
  RotateCcw,
  ListChecks,
} from "lucide-react";
import {
  Card,
  Button,
  ProgressBar,
  Badge,
} from "../components/ui";
import { getQuizQuestions, submitQuizAttempt } from "../api.js";

export default function QuizPlayer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getQuizQuestions(id)
      .then((res) => setQuestions(Array.isArray(res) ? res : []))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit() {
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) correctCount++;
    });
    const score = Math.round((correctCount / questions.length) * 100);
    let attempt;
    try {
      attempt = await submitQuizAttempt(id, score);
    } catch {
      attempt = { score, passed: score >= 70 };
    }
    setResult(attempt);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (loading) {
    return (
      <Card className="animate-fadeIn">
        <div className="space-y-4 p-2">
          <div className="skeleton h-8 w-1/2 rounded-lg" />
          <div className="skeleton h-24 rounded-xl" />
          <div className="skeleton h-12 rounded-xl" />
          <div className="skeleton h-12 rounded-xl" />
        </div>
      </Card>
    );
  }

  if (submitted) {
    const passed = result?.passed ?? result?.score >= 70;
    return (
      <div className="max-w-xl mx-auto animate-scaleIn">
        <Card className="p-8 sm:p-10 text-center">
          <div
            className={`mx-auto w-20 h-20 rounded-3xl flex items-center justify-center mb-6 shadow-lg ${
              passed
                ? "bg-gradient-to-br from-emerald-400 to-teal-500"
                : "bg-gradient-to-br from-rose-400 to-pink-500"
            }`}
          >
            {passed ? (
              <Trophy className="text-white" size={38} />
            ) : (
              <RotateCcw className="text-white" size={34} />
            )}
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            {passed ? "Quiz Passed!" : "Try Again"}
          </h1>
          <p className="text-slate-500 mt-2">You scored</p>
          <div className="my-6">
            <div
              className={`text-6xl font-extrabold ${
                passed ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {result?.score}%
            </div>
          </div>
          <Badge variant={passed ? "success" : "danger"} dot>
            {passed ? "Requirement met" : "Below passing mark"}
          </Badge>
          <div className="mt-8 flex justify-center">
            <Button variant="secondary" onClick={() => navigate(-1)}>
              <ArrowLeft size={16} /> Back to Course
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (questions.length === 0)
    return (
      <Card className="p-10 text-center text-slate-500">
        No questions available for this quiz.
      </Card>
    );

  const currentQuestion = questions[currentIdx];
  const selected = answers[currentIdx];
  const progress = ((currentIdx + 1) / questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500">
          <ListChecks size={18} className="text-brand-600" />
          Quiz in Progress
        </span>
        <Badge variant="primary">
          Question {currentIdx + 1} of {questions.length}
        </Badge>
      </div>

      <ProgressBar value={progress} size="sm" />

      <Card className="p-6 sm:p-8">
        <h3 className="text-lg font-bold text-slate-900 leading-relaxed">
          {currentQuestion.prompt}
        </h3>
        <div className="mt-6 space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selected === idx;
            return (
              <button
                key={idx}
                onClick={() => setAnswers({ ...answers, [currentIdx]: idx })}
                className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 flex items-center gap-3 ${
                  isSelected
                    ? "border-brand-500 bg-brand-50 ring-1 ring-brand-200"
                    : "border-slate-200 bg-white hover:border-brand-300 hover:bg-slate-50"
                }`}
              >
                <span
                  className={`w-6 h-6 shrink-0 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-colors ${
                    isSelected
                      ? "border-brand-600 bg-brand-600 text-white"
                      : "border-slate-300 text-transparent"
                  }`}
                >
                  {isSelected ? <CheckCircle2 size={14} /> : idx + 1}
                </span>
                <span
                  className={`text-sm font-medium ${
                    isSelected ? "text-brand-700" : "text-slate-700"
                  }`}
                >
                  {option}
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={() => setCurrentIdx(currentIdx - 1)}
          disabled={currentIdx === 0}
        >
          <ArrowLeft size={16} /> Previous
        </Button>

        {currentIdx < questions.length - 1 ? (
          <Button
            variant="gradient"
            onClick={() => setCurrentIdx(currentIdx + 1)}
            disabled={selected === undefined}
          >
            Next <ArrowRight size={16} />
          </Button>
        ) : (
          <Button
            variant="success"
            onClick={handleSubmit}
            disabled={selected === undefined}
          >
            <CheckCircle2 size={16} /> Submit Quiz
          </Button>
        )}
      </div>

      {selected === undefined && (
        <p className="text-center text-xs text-slate-400">
          Select an answer to continue.
        </p>
      )}
    </div>
  );
}
