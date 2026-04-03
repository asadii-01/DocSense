import TopNav from "./components/TopNav";
import WelcomeHero from "./components/WelcomeHero";
import StatCards from "./components/StatCards";
import RecentDocuments from "./components/RecentDocuments";
import QuickActions from "./components/QuickActions";
import CompanyOverview from "./components/CompanyOverview";
import SystemStatus from "./components/SystemStatus";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-surface flex flex-col w-full">
      <TopNav />
      <div className="flex-1 p-8">
        <div className="max-w-[1400px] mx-auto">
          {/* Welcome Hero */}
          <div className="mb-8">
            <WelcomeHero />
          </div>

          {/* Key Metrics Row */}
          <div className="mb-6">
            <StatCards />
          </div>

          {/* Main Content: Quick Actions + Company Overview */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-6">
            <div className="md:col-span-8">
              <QuickActions />
            </div>
            <div className="md:col-span-4 flex flex-col">
              <CompanyOverview />
            </div>
          </div>

          {/* Bottom Row: Recent Documents + System Status */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 flex flex-col">
              <RecentDocuments />
            </div>
            <div className="md:col-span-4 flex flex-col">
              <SystemStatus />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
