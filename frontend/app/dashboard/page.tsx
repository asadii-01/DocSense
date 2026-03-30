import TopNav from "./components/TopNav";
import StatCards from "./components/StatCards";
import PostureCard from "./components/PostureCard";
import ActivityFeed from "./components/ActivityFeed";
import RecentAnalyses from "./components/RecentAnalyses";
import QuickActions from "./components/QuickActions";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-surface flex flex-col w-full">
      <TopNav />
      <div className="flex-1 p-8">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-headline font-bold text-on-surface">Overview</h1>
            <p className="text-sm text-on-surface-variant mt-1">Monitor your global compliance posture and recent cognitive analyses.</p>
          </div>
          
          {/* Hero Row: Posture Card + Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-6">
            <div className="md:col-span-8">
              <PostureCard />
            </div>
            <div className="md:col-span-4 flex flex-col">
              <QuickActions />
            </div>
          </div>

          {/* Key Metrics Row */}
          <div className="mb-6">
            <StatCards />
          </div>

          {/* Activity Row: Recent Analyses + Live Activity */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 flex flex-col">
              <RecentAnalyses />
            </div>
            <div className="md:col-span-4 flex flex-col">
              <ActivityFeed />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
