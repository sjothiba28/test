'use client';

import React, { useState } from 'react';
import { assignments, courses } from '@/lib/mockData';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  startOfMonth, 
  endOfMonth, 
  isSameMonth, 
  isSameDay, 
  isToday 
} from 'date-fns';

export default function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  const getCourse = (courseId: string) => 
    courses.find(c => c.id === courseId) || { name: 'Unknown', code: 'N/A', color: 'bg-gray-500' };

  return (
    <div className="flex flex-col h-full rounded-xl border bg-white shadow-sm" id="calendar">
      <div className="p-6 border-b flex items-center justify-between">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <CalendarIcon className="h-5 w-5" /> Calendar
        </h3>
        <div className="flex items-center gap-4">
          <button onClick={prevMonth} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronLeft className="h-5 w-5 text-gray-600" />
          </button>
          <span className="font-medium min-w-[120px] text-center">
            {format(currentDate, 'MMMM yyyy')}
          </span>
          <button onClick={nextMonth} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronRight className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </div>
      
      <div className="flex-1 p-4 flex flex-col">
        {/* Days of week header */}
        <div className="grid grid-cols-7 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="flex-1 grid grid-cols-7 gap-1">
          {days.map((day, idx) => {
            const dayAssignments = assignments.filter(a => isSameDay(a.dueDate, day));
            const isCurrentMonth = isSameMonth(day, monthStart);
            
            return (
              <div 
                key={idx} 
                className={`flex flex-col border rounded-md p-1 min-h-[80px] ${
                  !isCurrentMonth ? 'bg-gray-50/50 text-gray-400' : 'bg-white'
                } ${isToday(day) ? 'ring-2 ring-blue-500 ring-inset' : 'border-gray-100'}`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full ${
                    isToday(day) ? 'bg-blue-500 text-white' : ''
                  }`}>
                    {format(day, 'd')}
                  </span>
                </div>
                
                <div className="flex-1 overflow-y-auto space-y-1 scrollbar-hide">
                  {dayAssignments.map(assignment => {
                    const course = getCourse(assignment.courseId);
                    return (
                      <div 
                        key={assignment.id} 
                        className={`text-[10px] px-1.5 py-0.5 rounded truncate ${course.color} text-white bg-opacity-90`}
                        title={assignment.title}
                      >
                        {course.code}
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
