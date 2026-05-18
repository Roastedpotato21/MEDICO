import { Activity, AlertTriangle, CheckCircle, Truck, XCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAmbulances, useEmergencies, useUpdateEmergency } from "@/hooks/use-medico-data";
import { type Severity } from "@/lib/emergency-store";

const severityBadge: Record<Severity, string> = {
  high: "bg-red-100 text-red-700 border-red-200",
  medium: "bg-orange-100 text-orange-700 border-orange-200",
  low: "bg-green-100 text-green-700 border-green-200",
};

export default function AdminDashboard() {
  const { data: emergencies = [], isLoading } = useEmergencies();
  const { data: ambulances = [] } = useAmbulances();
  const updateEmergency = useUpdateEmergency();
  const nextAvailableAmbulance = ambulances.find((ambulance) => ambulance.status === "available");

  const stats = [
    {
      label: "Active Alerts",
      value: emergencies.filter((emergency) => emergency.status !== "resolved" && emergency.status !== "rejected").length,
      icon: AlertTriangle,
      color: "text-primary",
    },
    {
      label: "Dispatched",
      value: emergencies.filter((emergency) => emergency.status === "dispatched" || emergency.status === "en-route").length,
      icon: Truck,
      color: "text-emergency-medium",
    },
    {
      label: "Resolved",
      value: emergencies.filter((emergency) => emergency.status === "resolved").length,
      icon: CheckCircle,
      color: "text-accent",
    },
    {
      label: "Ambulances",
      value: `${ambulances.filter((ambulance) => ambulance.status === "available").length}/${ambulances.length || 0}`,
      icon: Activity,
      color: "text-muted-foreground",
    },
  ];

  return (
    <div className="container space-y-8 py-8">
      <div>
        <h1 className="font-display text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Real-time emergency control center</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card key={label}>
            <CardContent className="flex items-center gap-4 p-6">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-secondary ${color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold">{value}</p>
                <p className="text-sm text-muted-foreground">{label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-display">Emergency Requests</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="py-12 text-center text-muted-foreground">Loading dashboard data...</div>
          ) : emergencies.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-12 text-muted-foreground">
              <Activity className="h-12 w-12" />
              <p>No emergency requests yet. Use the SOS button to create one.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {emergencies.map((emergency) => (
                <div key={emergency.id} className="fade-in flex flex-col gap-4 rounded-lg border p-4 sm:flex-row sm:items-center">
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display font-semibold">{emergency.id}</span>
                      <Badge variant="outline" className={severityBadge[emergency.severity]}>
                        {emergency.severity.toUpperCase()}
                      </Badge>
                      <Badge variant="outline">{emergency.status}</Badge>
                      {emergency.assignedAmbulance ? <Badge variant="outline">{emergency.assignedAmbulance}</Badge> : null}
                    </div>
                    <p className="text-sm">{emergency.symptoms}</p>
                    <p className="text-xs text-muted-foreground">
                      {emergency.patientName} • {emergency.phone} • {new Date(emergency.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {emergency.status === "pending" && (
                      <>
                        <Button
                          size="sm"
                          disabled={!nextAvailableAmbulance || updateEmergency.isPending}
                          onClick={() => {
                            void updateEmergency.mutateAsync({
                              id: emergency.id,
                              update: {
                                status: "dispatched",
                                assignedAmbulance: nextAvailableAmbulance?.id,
                              },
                            });
                          }}
                        >
                          <Truck className="mr-1 h-3 w-3" /> Dispatch
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={updateEmergency.isPending}
                          onClick={() => {
                            void updateEmergency.mutateAsync({
                              id: emergency.id,
                              update: { status: "rejected" },
                            });
                          }}
                        >
                          <XCircle className="mr-1 h-3 w-3" /> Reject
                        </Button>
                      </>
                    )}
                    {(emergency.status === "dispatched" || emergency.status === "en-route" || emergency.status === "arrived") && (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={updateEmergency.isPending}
                        onClick={() => {
                          void updateEmergency.mutateAsync({
                            id: emergency.id,
                            update: { status: "resolved" },
                          });
                        }}
                      >
                        <CheckCircle className="mr-1 h-3 w-3" /> Resolve
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
