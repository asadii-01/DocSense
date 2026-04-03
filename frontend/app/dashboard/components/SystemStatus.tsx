"use client";

import { useEffect, useState } from "react";
import { healthCheck } from "@/lib/apiClient";
import type { HealthResponse } from "@/lib/types";
import {
  CheckCircle2,
  AlertTriangle,
  Server,
  RefreshCw,
  Shield,
  Database,
  Cpu,
} from "lucide-react";

interface ServiceItem {
  name: string;
  icon: React.ReactNode;
  status: "online" | "degraded" | "offline";
}

export default function SystemStatus() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  function fetchHealth() {
    setLoading(true);
    healthCheck()
      .then((h) => {
        setHealth(h);
        setLastChecked(new Date());
      })
      .catch(() => {
        setHealth({
          status: "degraded",
          issues: ["Unable to reach backend"],
          active_sessions: 0,
        });
        setLastChecked(new Date());
      })
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    fetchHealth();
  }, []);

  const isHealthy = health?.status === "healthy";

  const services: ServiceItem[] = [
    {
      name: "API Server",
      icon: <Server className="w-4 h-4" />,
      status: health ? (isHealthy ? "online" : "degraded") : "offline",
    },
    {
      name: "Vector Database",
      icon: <Database className="w-4 h-4" />,
      status: health ? (isHealthy ? "online" : "degraded") : "offline",
    },
    {
      name: "AI Engine",
      icon: <Cpu className="w-4 h-4" />,
      status: health ? (isHealthy ? "online" : "degraded") : "offline",
    },
    {
      name: "Auth Service",
      icon: <Shield className="w-4 h-4" />,
      status: health ? "online" : "offline",
    },
  ];

  const statusConfig = {
    online: {
      dot: "bg-success",
      text: "text-success",
      label: "Online",
    },
    degraded: {
      dot: "bg-[#f59e0b]",
      text: "text-[#f59e0b]",
      label: "Degraded",
    },
    offline: {
      dot: "bg-error",
      text: "text-error",
      label: "Offline",
    },
  };

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/20 h-full flex flex-col">
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-lg font-headline font-bold text-on-surface">
          System Status
        </h3>
        <button
          onClick={fetchHealth}
          className="p-2 rounded-lg hover:bg-surface-container transition-colors group"
          title="Refresh status"
        >
          <RefreshCw
            className={`w-4 h-4 text-on-surface-variant group-hover:text-primary transition-colors ${
              loading ? "animate-spin" : ""
            }`}
          />
        </button>
      </div>

      {/* Overall status */}
      <div
        className={`rounded-xl p-4 mb-5 flex items-center gap-3 ${
          loading
            ? "bg-surface-container"
            : isHealthy
              ? "bg-success-container/50"
              : "bg-error-container/50"
        }`}
      >
        {loading ? (
          <div className="w-8 h-8 rounded-full bg-surface-container-high animate-pulse" />
        ) : isHealthy ? (
          <CheckCircle2 className="w-8 h-8 text-success shrink-0" />
        ) : (
          <AlertTriangle className="w-8 h-8 text-error shrink-0" />
        )}
        <div>
          {loading ? (
            <div className="space-y-1.5">
              <div className="h-4 w-28 rounded bg-surface-container-high animate-pulse" />
              <div className="h-3 w-40 rounded bg-surface-container animate-pulse" />
            </div>
          ) : (
            <>
              <p className="text-sm font-bold text-on-surface">
                {isHealthy ? "All Systems Operational" : "Issues Detected"}
              </p>
              <p className="text-xs text-on-surface-variant">
                {health?.active_sessions ?? 0} active{" "}
                {(health?.active_sessions ?? 0) === 1 ? "session" : "sessions"}
              </p>
            </>
          )}
        </div>
      </div>

      {/* Service items */}
      <div className="flex-1 space-y-2.5">
        {services.map((service) => {
          const cfg = statusConfig[service.status];
          return (
            <div
              key={service.name}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-surface-container-low/50"
            >
              <div className="text-on-surface-variant">{service.icon}</div>
              <span className="flex-1 text-sm text-on-surface font-medium">
                {service.name}
              </span>
              <div className="flex items-center gap-1.5">
                <div
                  className={`w-2 h-2 rounded-full ${cfg.dot} ${
                    service.status === "online" ? "animate-pulse" : ""
                  }`}
                />
                <span className={`text-xs font-semibold ${cfg.text}`}>
                  {cfg.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Issues list */}
      {health?.issues && health.issues.length > 0 && (
        <div className="mt-4 pt-4 border-t border-outline-variant/15">
          <p className="text-xs font-bold text-error mb-2">Issues:</p>
          {health.issues.map((issue, i) => (
            <p key={i} className="text-xs text-on-surface-variant ml-2 mb-1">
              • {issue}
            </p>
          ))}
        </div>
      )}

      {/* Last checked */}
      {lastChecked && (
        <div className="mt-4 pt-4 border-t border-outline-variant/15">
          <p className="text-xs text-outline">
            Last checked:{" "}
            {lastChecked.toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
      )}
    </div>
  );
}
