import { useEffect, useState } from "react";
import { Clock, MapPin, Phone, Truck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAmbulances, useEmergencies } from "@/hooks/use-medico-data";

const PATIENT_POS = { x: 75, y: 30 };

export default function Tracking() {
  const { data: emergencies = [] } = useEmergencies();
  const { data: ambulances = [], isLoading } = useAmbulances();
  const trackedEmergency =
    emergencies.find(
      (emergency) =>
        emergency.assignedAmbulance === "AMB-001" &&
        emergency.status !== "resolved" &&
        emergency.status !== "rejected",
    ) ??
    emergencies.find(
      (emergency) =>
        emergency.assignedAmbulance &&
        emergency.status !== "resolved" &&
        emergency.status !== "rejected",
    );
  const trackedAmbulance =
    ambulances.find((ambulance) => ambulance.id === trackedEmergency?.assignedAmbulance) ??
    ambulances.find((ambulance) => ambulance.id === "AMB-001") ??
    ambulances[0];
  const [ambulancePos, setAmbulancePos] = useState({ x: 15, y: 70 });
  const [eta, setEta] = useState(8);

  useEffect(() => {
    const interval = setInterval(() => {
      setAmbulancePos((prev) => ({
        x: prev.x + (PATIENT_POS.x - prev.x) * 0.03,
        y: prev.y + (PATIENT_POS.y - prev.y) * 0.03,
      }));
      setEta((prev) => Math.max(1, prev - 0.15));
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container space-y-6 py-8">
      <div>
        <h1 className="font-display text-3xl font-bold">Ambulance Tracking</h1>
        <p className="text-muted-foreground">
          {trackedEmergency ? `Tracking ${trackedEmergency.id}` : "Live tracking view"}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardContent className="p-0">
            <div className="relative h-[400px] overflow-hidden rounded-lg bg-gradient-to-br from-green-50 via-blue-50 to-green-50 md:h-[500px]">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={`h-${i}`}
                  className="absolute left-0 right-0 border-t border-muted/30"
                  style={{ top: `${(i + 1) * 10}%` }}
                />
              ))}
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={`v-${i}`}
                  className="absolute bottom-0 top-0 border-l border-muted/30"
                  style={{ left: `${(i + 1) * 10}%` }}
                />
              ))}

              <div className="absolute bottom-0 top-0 left-[30%] w-[3px] bg-muted-foreground/20" />
              <div className="absolute bottom-0 top-0 left-[60%] w-[3px] bg-muted-foreground/20" />
              <div className="absolute left-0 right-0 top-[40%] h-[3px] bg-muted-foreground/20" />
              <div className="absolute left-0 right-0 top-[70%] h-[3px] bg-muted-foreground/20" />

              <svg className="absolute inset-0 h-full w-full">
                <line
                  x1={`${ambulancePos.x}%`}
                  y1={`${ambulancePos.y}%`}
                  x2={`${PATIENT_POS.x}%`}
                  y2={`${PATIENT_POS.y}%`}
                  stroke="hsl(0,72%,51%)"
                  strokeWidth="2"
                  strokeDasharray="8,4"
                  opacity="0.6"
                />
              </svg>

              <div className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${PATIENT_POS.x}%`, top: `${PATIENT_POS.y}%` }}>
                <div className="flex flex-col items-center gap-1">
                  <div className="sos-pulse flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-card px-2 py-0.5 text-xs font-semibold shadow">You</span>
                </div>
              </div>

              <div
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-500"
                style={{ left: `${ambulancePos.x}%`, top: `${ambulancePos.y}%` }}
              >
                <div className="flex flex-col items-center gap-1">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg">
                    <Truck className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-card px-2 py-0.5 text-xs font-semibold shadow">
                    {trackedAmbulance?.id ?? "AMB-001"}
                  </span>
                </div>
              </div>

              <div className="absolute bottom-3 left-3 rounded-lg bg-card/90 px-3 py-2 text-xs shadow backdrop-blur">
                <span className="text-muted-foreground">Simulated live map</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 font-display text-lg">
                <Clock className="h-5 w-5 text-primary" /> ETA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-display text-4xl font-bold text-primary">{trackedEmergency ? Math.ceil(eta) : "--"} min</p>
              <p className="mt-1 text-sm text-muted-foreground">Estimated arrival time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="font-display text-lg">Ambulance Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Unit</span>
                <span className="text-sm font-semibold">
                  {trackedAmbulance ? `${trackedAmbulance.name} (${trackedAmbulance.id})` : "No unit assigned"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Driver</span>
                <span className="text-sm font-semibold">{trackedAmbulance?.driver ?? "Waiting for dispatch"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <Badge className="border-accent/20 bg-accent/10 text-accent">
                  {trackedEmergency?.status ?? trackedAmbulance?.status ?? "idle"}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Contact</span>
                <span className="flex items-center gap-1 text-sm font-semibold">
                  <Phone className="h-3 w-3" /> {trackedAmbulance?.phone ?? "N/A"}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="font-display text-lg">All Units</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {isLoading ? (
                <div className="text-sm text-muted-foreground">Loading ambulance fleet...</div>
              ) : (
                ambulances.map((ambulance) => (
                  <div key={ambulance.id} className="flex items-center justify-between rounded-lg border p-2.5">
                    <div>
                      <p className="text-sm font-semibold">{ambulance.name}</p>
                      <p className="text-xs text-muted-foreground">{ambulance.driver}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        ambulance.status === "available"
                          ? "border-accent text-accent"
                          : "border-muted text-muted-foreground"
                      }
                    >
                      {ambulance.status}
                    </Badge>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
