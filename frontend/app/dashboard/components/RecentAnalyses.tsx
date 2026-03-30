import { MoreHorizontal } from "lucide-react";

export default function RecentAnalyses() {
  const documents = [
    {
      title: "Global HR Handbook",
      score: "88",
      status: "PASSED",
      time: "2 hours ago",
      thumb: "bg-primary-fixed/20",
      statusColor: "bg-success text-on-primary",
    },
    {
      title: "Q3 Financial Disclosures",
      score: "42",
      status: "FLAGGED",
      time: "5 hours ago",
      thumb: "bg-error-container/50",
      statusColor: "bg-error text-on-primary",
    },
    {
      title: "Data Privacy Addendum",
      score: "95",
      status: "PASSED",
      time: "1 day ago",
      thumb: "bg-primary-fixed/20",
      statusColor: "bg-success text-on-primary",
    },
    {
      title: "Vendor Agreement - Apex",
      score: "76",
      status: "REVIEW",
      time: "2 days ago",
      thumb: "bg-surface-container-high",
      statusColor: "bg-surface-dim text-on-surface",
    }
  ];

  return (
    <div className="col-span-12">
      <div className="flex justify-between items-center mb-6 mt-4">
        <h3 className="text-lg font-headline font-bold text-on-surface">Recent Analyses</h3>
        <button className="text-xs font-bold text-primary hover:underline">Browse Library</button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {documents.map((doc, i) => (
          <div key={i} className="bg-surface-container-lowest rounded-xl border border-outline-variant/20 overflow-hidden hover:shadow-md transition-all group cursor-pointer flex flex-col">
            <div className={`aspect-video w-full ${doc.thumb} relative p-4 flex flex-col justify-end`}>
              <span className={`absolute bottom-3 left-3 text-[0.6rem] font-bold px-2 py-0.5 rounded-sm tracking-wider ${doc.statusColor}`}>
                {doc.status}
              </span>
              <div className="absolute top-3 right-3 w-8 h-8 bg-surface-container-lowest/50 backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <MoreHorizontal className="w-4 h-4 text-on-surface" />
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-bold text-on-surface mb-1 truncate">{doc.title}</h4>
                <p className="text-xs text-on-surface-variant flex items-center justify-between">
                  <span>AI Score: <span className="font-semibold text-on-surface">{doc.score}</span></span>
                </p>
              </div>
              <p className="text-[0.65rem] text-outline mt-3">{doc.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
