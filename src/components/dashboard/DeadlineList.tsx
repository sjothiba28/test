import React from 'react';
import { assignments, courses, Assignment } from '@/lib/mockData';
import { format, isToday, isTomorrow, isPast } from 'date-fns';
import { CheckCircle2, Circle, Clock } from 'lucide-react';

export default function DeadlineList() {
  // Sort assignments by due date ascending
  const sortedAssignments = [...assignments].sort(
    (a, b) => a.dueDate.getTime() - b.dueDate.getTime()
  );

  const getCourse = (courseId: string) => 
    courses.find(c => c.id === courseId) || { name: 'Unknown', code: 'N/A', color: 'bg-gray-500' };

  const formatDate = (date: Date) => {
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'MMM d');
  };

  const getUrgencyColor = (date: Date, status: string) => {
    if (status === 'done') return 'text-gray-400';
    if (isPast(date) && !isToday(date)) return 'text-red-500 font-bold';
    if (isToday(date)) return 'text-orange-500 font-bold';
    return 'text-gray-600';
  };

  return (
    <div className="flex flex-col h-full rounded-xl border bg-white shadow-sm" id="deadline-list">
      <div className="p-6 border-b">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Clock className="h-5 w-5" /> Upcoming Deadlines
        </h3>
      </div>
      <div className="flex-1 overflow-auto p-2">
        {sortedAssignments.length === 0 ? (
          <div className="p-4 text-center text-gray-500">No upcoming deadlines!</div>
        ) : (
          <ul className="space-y-2">
            {sortedAssignments.map((assignment: Assignment) => {
              const course = getCourse(assignment.courseId);
              return (
                <li 
                  key={assignment.id} 
                  className={`flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors ${
                    assignment.status === 'done' ? 'opacity-60' : ''
                  }`}
                >
                  <button className="mt-0.5 text-gray-400 hover:text-blue-500 transition-colors">
                    {assignment.status === 'done' ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className={`font-medium truncate ${assignment.status === 'done' ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                      {assignment.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-xs">
                      <span className={`px-2 py-0.5 rounded-full text-white ${course.color}`}>
                        {course.code}
                      </span>
                      <span className="text-gray-500 capitalize">{assignment.type}</span>
                    </div>
                  </div>
                  <div className="text-right whitespace-nowrap">
                    <span className={`text-sm ${getUrgencyColor(assignment.dueDate, assignment.status)}`}>
                      {formatDate(assignment.dueDate)}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
