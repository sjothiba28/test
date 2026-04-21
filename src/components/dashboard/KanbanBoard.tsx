import React from 'react';
import { assignments, courses, Assignment } from '@/lib/mockData';
import { KanbanSquare } from 'lucide-react';
import { format } from 'date-fns';

export default function KanbanBoard() {
  const columns = [
    { id: 'todo', title: 'To Do', bgColor: 'bg-gray-100' },
    { id: 'in-progress', title: 'In Progress', bgColor: 'bg-blue-50' },
    { id: 'done', title: 'Done', bgColor: 'bg-green-50' }
  ];

  const getCourse = (courseId: string) => 
    courses.find(c => c.id === courseId) || { name: 'Unknown', code: 'N/A', color: 'bg-gray-500' };

  return (
    <div className="flex flex-col h-full rounded-xl border bg-white shadow-sm" id="kanban">
      <div className="p-6 border-b">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <KanbanSquare className="h-5 w-5" /> Kanban Board
        </h3>
      </div>
      <div className="flex-1 overflow-x-auto p-4">
        <div className="flex gap-4 h-full min-w-max">
          {columns.map(col => {
            const colAssignments = assignments.filter(a => a.status === col.id);
            return (
              <div key={col.id} className={`flex flex-col w-64 rounded-lg ${col.bgColor} p-3`}>
                <h4 className="font-semibold text-gray-700 mb-3 flex items-center justify-between">
                  {col.title}
                  <span className="text-xs bg-white text-gray-500 px-2 py-0.5 rounded-full shadow-sm">
                    {colAssignments.length}
                  </span>
                </h4>
                <div className="flex-1 overflow-y-auto space-y-3">
                  {colAssignments.map((assignment: Assignment) => {
                    const course = getCourse(assignment.courseId);
                    return (
                      <div key={assignment.id} className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 cursor-grab active:cursor-grabbing">
                        <div className="flex items-center gap-2 mb-2">
                           <span className={`w-2 h-2 rounded-full ${course.color}`} />
                           <span className="text-xs text-gray-500 font-medium truncate">{course.code}</span>
                        </div>
                        <p className={`text-sm font-medium leading-tight mb-2 ${assignment.status === 'done' ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                          {assignment.title}
                        </p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span className="capitalize">{assignment.type}</span>
                          <span>{format(assignment.dueDate, 'MMM d')}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
