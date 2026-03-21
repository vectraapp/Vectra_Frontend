import { FiFileText, FiCalendar, FiLock, FiEye, FiClock, FiBookOpen } from 'react-icons/fi';

const QuestionCard = ({ question, hasAccess, onView, onSubscribe }) => {
  const getTypeStyles = (type) => {
    switch (type) {
      case 'exam':
        return {
          bg: 'bg-gradient-to-r from-primary/10 to-primary/5',
          text: 'text-primary',
          border: 'border-primary/20',
          badge: 'bg-primary text-white'
        };
      case 'test':
        return {
          bg: 'bg-gradient-to-r from-accent/10 to-accent/5',
          text: 'text-accent',
          border: 'border-accent/20',
          badge: 'bg-accent text-white'
        };
      default:
        return {
          bg: 'bg-gradient-to-r from-gray-100 to-gray-50',
          text: 'text-gray-600',
          border: 'border-gray-200',
          badge: 'bg-gray-500 text-white'
        };
    }
  };

  const styles = getTypeStyles(question.type);

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all duration-300 hover:-translate-y-1">
      {/* Card Header with gradient */}
      <div className={`${styles.bg} p-4 border-b ${styles.border}`}>
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 ${styles.badge} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
              <FiFileText size={20} />
            </div>
            <div>
              <h3 className="font-bold text-primary text-lg">{question.courseCode}</h3>
              <p className="text-sm text-neutral-dark/70 line-clamp-1">{question.courseName}</p>
            </div>
          </div>
          <span className={`${styles.badge} px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide shadow-sm`}>
            {question.type}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5">
        {/* Meta Information */}
        <div className="flex flex-wrap gap-3 mb-5">
          <div className="flex items-center text-sm text-neutral-dark/80 bg-gray-50 px-3 py-1.5 rounded-lg">
            <FiCalendar className="mr-2 text-primary" size={14} />
            <span className="font-medium">{question.year}</span>
          </div>
          {question.semester && (
            <div className="flex items-center text-sm text-neutral-dark/80 bg-gray-50 px-3 py-1.5 rounded-lg">
              <FiBookOpen className="mr-2 text-accent" size={14} />
              <span className="font-medium">{question.semester}</span>
            </div>
          )}
          {question.pageCount && (
            <div className="flex items-center text-sm text-neutral-dark/80 bg-gray-50 px-3 py-1.5 rounded-lg">
              <FiClock className="mr-2 text-gray-500" size={14} />
              <span className="font-medium">{question.pageCount} pages</span>
            </div>
          )}
        </div>

        {/* Action Button */}
        {hasAccess ? (
          <button
            onClick={() => onView(question)}
            className="w-full bg-gradient-to-r from-accent to-accent/90 text-white py-3.5 rounded-xl font-semibold hover:from-accent/90 hover:to-accent/80 transition-all duration-300 flex items-center justify-center shadow-md hover:shadow-lg group/btn"
          >
            <FiEye className="mr-2 group-hover/btn:scale-110 transition-transform" size={18} />
            View Question
          </button>
        ) : (
          <button
            onClick={() => onSubscribe(question)}
            className="w-full bg-gradient-to-r from-primary to-primary/90 text-white py-3.5 rounded-xl font-semibold hover:from-primary/90 hover:to-primary/80 transition-all duration-300 flex items-center justify-center shadow-md hover:shadow-lg group/btn"
          >
            <FiLock className="mr-2 group-hover/btn:scale-110 transition-transform" size={16} />
            Subscribe to Access
          </button>
        )}
      </div>

      {/* Hover accent line */}
      <div className={`h-1 w-0 group-hover:w-full ${question.type === 'exam' ? 'bg-primary' : 'bg-accent'} transition-all duration-500`} />
    </div>
  );
};

export default QuestionCard;
