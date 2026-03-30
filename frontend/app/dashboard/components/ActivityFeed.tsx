import { FileUp, ShieldAlert, CheckCircle2, RefreshCw } from "lucide-react";

export default function ActivityFeed() {
  const activities = [
    { 
      title: "Document Uploaded", 
      desc: "HR_Handbook_2025_Draft.pdf",
      time: "JUST NOW",
      icon: <FileUp className="w-4 h-4 text-primary" />,
      bgColor: "bg-primary-fixed"
    },
    { 
      title: "Risk Detected", 
      desc: "Data Privacy Addendum v2 - GDPR conflict.",
      time: "43 MIN AGO",
      icon: <ShieldAlert className="w-4 h-4 text-error" />,
      bgColor: "bg-error-container"
    },
    { 
      title: "Policy Approved", 
      desc: "Remote Work Guidelines",
      time: "2 HOURS AGO",
      icon: <CheckCircle2 className="w-4 h-4 text-success" />,
      bgColor: "bg-success-container"
    },
    { 
      title: "System Scan", 
      desc: "Automated framework alignment check.",
      time: "YESTERDAY",
      icon: <RefreshCw className="w-4 h-4 text-on-secondary-container" />,
      bgColor: "bg-secondary-container"
    }
  ];

  return (
    <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/20 flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-headline font-bold text-on-surface">Live Activity</h3>
        <button className="text-xs font-bold text-primary hover:underline">View All</button>
      </div>
      
      <div className="flex-1 space-y-6">
        {activities.map((item, i) => (
          <div key={i} className="flex gap-4 relative">
            {i !== activities.length - 1 && (
              <div className="absolute left-[15px] top-8 bottom-[-24px] w-px bg-outline-variant/30"></div>
            )}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 ${item.bgColor}`}>
              {item.icon}
            </div>
            <div>
              <p className="text-sm font-semibold text-on-surface">{item.title}</p>
              <p className="text-xs text-on-surface-variant mt-0.5">{item.desc}</p>
              <p className="text-[0.65rem] font-bold text-outline mt-2 tracking-wider">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
