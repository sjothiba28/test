import React from 'react';
import Link from 'next/link';
import { Home, Calendar, LayoutDashboard, ListTodo, Settings } from 'lucide-react';

export default function Sidebar() {
  return (
    <div className="flex h-screen w-64 flex-col border-r bg-gray-50/40">
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <LayoutDashboard className="h-6 w-6 text-blue-600" />
          <span className="">BrightDash</span>
        </Link>
      </div>
      <div className="flex-1 overflow-auto py-2">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-gray-900"
          >
            <Home className="h-4 w-4" />
            Overview
          </Link>
          <Link
            href="#deadline-list"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-gray-900"
          >
            <ListTodo className="h-4 w-4" />
            Deadlines
          </Link>
          <Link
            href="#kanban"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-gray-900"
          >
            <LayoutDashboard className="h-4 w-4" />
            Kanban Board
          </Link>
          <Link
            href="#calendar"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-gray-900"
          >
            <Calendar className="h-4 w-4" />
            Calendar
          </Link>
        </nav>
      </div>
      <div className="mt-auto p-4 border-t">
        <Link
          href="#"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-gray-900"
        >
          <Settings className="h-4 w-4" />
          Settings
        </Link>
      </div>
    </div>
  );
}
