import { ShieldCheck, FileSearch, AlertCircle, TrendingUp, Clock } from "lucide-react";

export default function StatCards() {
  const stats = [
    { 
      label: "TOTAL ANALYZED", 
      value: "2,451", 
      badge: "+12%", 
      badgeColor: "text-success bg-success-container", 
      icon: <FileSearch className="w-5 h-5" />, 
      borderColor: "border-primary-fixed-dim" 
    },
    { 
      label: "CRITICAL RISKS", 
      value: "3", 
      badge: "-2", 
      badgeColor: "text-success bg-success-container", 
      icon: <AlertCircle className="w-5 h-5" />, 
      borderColor: "border-error" 
    },
    { 
      label: "PENDING REVIEWS", 
      value: "14", 
      badge: "2 Urgent", 
      badgeColor: "text-error bg-error-container", 
      icon: <Clock className="w-5 h-5" />, 
      borderColor: "border-secondary-fixed" 
    },
    { 
      label: "COMPLIANCE SCORE", 
      value: "98/100", 
      badge: "+1.2", 
      badgeColor: "text-success bg-success-container", 
      icon: <TrendingUp className="w-5 h-5" />, 
      borderColor: "border-primary" 
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 col-span-12">
      {stats.map((stat, i) => (
        <div key={i} className={`bg-surface-container-lowest rounded-xl p-6 shadow-sm border-b-4 ${stat.borderColor}`}>
          <div className="flex justify-between items-start mb-4">
            <p className="text-xs font-bold text-on-surface-variant tracking-wider">{stat.label}</p>
            <div className="p-2 bg-surface-container rounded-lg text-primary">
              {stat.icon}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <h3 className="text-3xl font-headline font-bold text-on-surface">{stat.value}</h3>
            <span className={`text-xs font-bold px-2 py-1 rounded-md ${stat.badgeColor}`}>
              {stat.badge}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
