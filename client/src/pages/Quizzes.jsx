import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HelpCircle, PlayCircle, ArrowRight, BookOpen } from "lucide-react";
import {
  PageHeader,
  Card,
  Badge,
  Button,
  EmptyState,
} from "../components/ui";
import { getQuizzes } from "../api.js";

export default function Quizzes() {
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getQuizzes()
      .then((res) => setQuizzes(Array.isArray(res) ? res : []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Assessment"
        icon={<HelpCircle size={22} />}
        title="Available Quizzes"
        description="Test your knowledge across all enrolled courses."
      />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skeleton h-40 rounded-2xl" />
          ))}
        </div>
      ) : quizzes.length === 0 ? (
        <Card className="py-2">
          <EmptyState
            icon={<HelpCircle size={30} />}
            title="No quizzes available"
            description="Quizzes for your courses will appear here."
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {quizzes.map((quiz) => (
            <Card key={quiz._id || quiz.id} hover className="p-6 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-4">
                <span className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center ring-1 ring-inset ring-amber-100">
                  <HelpCircle size={20} />
                </span>
                <Badge variant="warning">Pass: {quiz.passMark}%</Badge>
              </div>
              <h3 className="font-bold text-slate-900 text-lg line-clamp-1">
                {quiz.title}
              </h3>
              <p className="text-sm text-slate-500 mt-1 mb-5 flex items-center gap-1.5">
                <BookOpen size={14} className="text-slate-400" />
                <span className="line-clamp-1">{quiz.courseId}</span>
              </p>
              <Button
                variant="secondary"
                className="mt-auto w-full"
                onClick={() => navigate(`/quiz-player/${quiz._id || quiz.id}`)}
              >
                <PlayCircle size={16} /> Take Quiz
                <ArrowRight size={14} />
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
