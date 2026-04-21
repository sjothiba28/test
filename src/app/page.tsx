import DashboardLayout from '@/components/layout/DashboardLayout';
import DeadlineList from '@/components/dashboard/DeadlineList';
import KanbanBoard from '@/components/dashboard/KanbanBoard';
import CalendarView from '@/components/dashboard/CalendarView';

export default function Home() {
  return (
    <DashboardLayout>
      <div className="grid gap-6">
        <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
        <p className="text-gray-500">Welcome to your Brightspace dashboard. Here is a glance at your upcoming work.</p>
        
        {/* Widgets */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="h-[400px]">
            <DeadlineList />
          </div>
          <div className="h-[400px] lg:col-span-2">
            <KanbanBoard />
          </div>
          <div className="h-[500px] lg:col-span-3">
            <CalendarView />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
