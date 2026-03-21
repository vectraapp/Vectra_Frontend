import QuestionCard from './QuestionCard';
import LoadingSpinner from '../common/LoadingSpinner';

const QuestionList = ({ questions, loading, hasAccess, onViewQuestion, onSubscribe }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-neutral-dark mb-2">
          No questions found
        </h3>
        <p className="text-gray-500">
          Try adjusting your filters to find questions
        </p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {questions.map((question) => (
        <QuestionCard
          key={question._id}
          question={question}
          hasAccess={hasAccess}
          onView={onViewQuestion}
          onSubscribe={onSubscribe}
        />
      ))}
    </div>
  );
};

export default QuestionList;
