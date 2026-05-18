import { AlertTriangle, CheckCircle, MapPin, Navigation, Phone, Truck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAmbulances, useEmergencies, useUpdateEmergency } from "@/hooks/use-medico-data";

export default function DriverPanel() {
  const { data: emergencies = [], isLoading } = useEmergencies();
  const { data: ambulances = [] } = useAmbulances();
  const updateEmergency = useUpdateEmergency();
  const currentAmbulance = ambulances.find((ambulance) => ambulance.id === "AMB-001") ?? ambulances[0];
  const assigned = emergencies.filter(
    (emergency) =>
      emergency.assignedAmbulance === currentAmbulance?.id &&
      emergency.status !== "resolved" &&
      emergency.status !== "rejected",
  );
  const driverStatus = currentAmbulance?.status === "available" ? "available" : "on-duty";

  return (
    <div className="container space-y-6 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Ambulance Driver Panel</h1>
          <p className="text-muted-foreground">
            {currentAmbulance ? `${currentAmbulance.name} - ${currentAmbulance.driver}` : "Assign a driver in Supabase"}
          </p>
        </div>
        <Badge
          className={
            driverStatus === "available"
              ? "border-accent/20 bg-accent/10 text-accent"
              : "border-orange-200 bg-emergency-medium/10 text-emergency-medium"
          }
        >
          {driverStatus === "available" ? "Available" : "On Duty"}
        </Badge>
      </div>

      {isLoading ? (
        <Card>
          <CardContent className="py-16 text-center text-muted-foreground">Loading driver assignments...</CardContent>
        </Card>
      ) : assigned.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-4 py-16">
            <Truck className="h-16 w-16 text-muted-foreground/30" />
            <p className="font-display text-muted-foreground">No active assignments</p>
            <p className="text-sm text-muted-foreground">Waiting for dispatch from admin dashboard</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {assigned.map((emergency) => (
            <Card key={emergency.id} className="border-l-4 border-l-primary">
              <CardContent className="space-y-4 p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-primary" />
                      <span className="font-display text-lg font-bold">{emergency.id}</span>
                      <Badge variant="outline" className="border-red-200 bg-red-50 text-red-700">
                        {emergency.severity.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm">{emergency.symptoms}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 rounded-lg bg-secondary p-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Patient:</span> <strong>{emergency.patientName}</strong>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Phone:</span> <strong>{emergency.phone}</strong>
                  </div>
                  <div className="col-span-2">
                    <span className="text-muted-foreground">Address:</span> <strong>{emergency.address}</strong>
                  </div>
                </div>

                <div className="flex gap-2">
                  {emergency.status === "dispatched" && (
                    <Button
                      className="flex-1"
                      disabled={updateEmergency.isPending}
                      onClick={() => {
                        void updateEmergency.mutateAsync({ id: emergency.id, update: { status: "en-route" } });
                      }}
                    >
                      <Navigation className="mr-2 h-4 w-4" /> Start Navigation
                    </Button>
                  )}
                  {emergency.status === "en-route" && (
                    <Button
                      className="flex-1"
                      disabled={updateEmergency.isPending}
                      onClick={() => {
                        void updateEmergency.mutateAsync({ id: emergency.id, update: { status: "arrived" } });
                      }}
                    >
                      <MapPin className="mr-2 h-4 w-4" /> Mark Arrived
                    </Button>
                  )}
                  {emergency.status === "arrived" && (
                    <Button
                      className="flex-1 bg-accent hover:bg-accent/90"
                      disabled={updateEmergency.isPending}
                      onClick={() => {
                        void updateEmergency.mutateAsync({ id: emergency.id, update: { status: "resolved" } });
                      }}
                    >
                      <CheckCircle className="mr-2 h-4 w-4" /> Complete
                    </Button>
                  )}
                  <Button variant="outline" size="icon" asChild>
                    <a href={`tel:${emergency.phone}`}>
                      <Phone className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
