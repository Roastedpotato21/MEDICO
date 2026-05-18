import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { AlertTriangle, Brain, CheckCircle, Loader2, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCurrentLocation } from "@/hooks/use-current-location";
import { useCreateEmergency } from "@/hooks/use-medico-data";
import { classifySeverity, type Severity } from "@/lib/emergency-store";

const severityConfig: Record<Severity, { label: string; color: string; bg: string }> = {
  high: { label: "HIGH - Immediate Dispatch", color: "text-emergency-high", bg: "bg-red-50 border-red-200" },
  medium: { label: "MEDIUM - Hospital Notified", color: "text-emergency-medium", bg: "bg-orange-50 border-orange-200" },
  low: { label: "LOW - First Aid Guidance", color: "text-emergency-low", bg: "bg-green-50 border-green-200" },
};

export default function SOSDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const navigate = useNavigate();
  const createEmergency = useCreateEmergency();
  const { location, locationLabel, requestLocation } = useCurrentLocation({ autoRequest: false });
  const [step, setStep] = useState<"form" | "analyzing" | "result">("form");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState<ReturnType<typeof classifySeverity> | null>(null);
  const [emergencyId, setEmergencyId] = useState("");

  useEffect(() => {
    if (open && !location) {
      requestLocation();
    }
  }, [location, open, requestLocation]);

  async function handleSubmit() {
    if (!symptoms.trim() || !location) return;

    setStep("analyzing");

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      const classification = classifySeverity(symptoms);
      setResult(classification);

      const emergency = await createEmergency.mutateAsync({
        patientName: name || "Anonymous",
        phone: phone || "N/A",
        symptoms,
        severity: classification.severity,
        location,
        address:
          locationLabel ??
          `Latitude ${location.lat.toFixed(5)}, Longitude ${location.lng.toFixed(5)}`,
        triageReasoning: classification.reasoning,
        triageConfidence: classification.confidence,
      });

      setEmergencyId(emergency.id);
      setStep("result");
    } catch (error) {
      setStep("form");
      toast.error(error instanceof Error ? error.message : "Unable to submit the emergency alert.");
    }
  }

  function handleClose() {
    onOpenChange(false);
    setTimeout(() => {
      setStep("form");
      setResult(null);
      setName("");
      setPhone("");
      setSymptoms("");
      setEmergencyId("");
    }, 300);
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display">
            <AlertTriangle className="h-5 w-5 text-primary" />
            Emergency Alert
          </DialogTitle>
        </DialogHeader>

        {step === "form" && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 rounded-lg bg-emergency-bg p-3 text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-primary" />
              <span>
                {location
                  ? locationLabel ?? `GPS captured: ${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`
                  : "Location not available yet"}
              </span>
            </div>
            {!location && (
              <Button variant="outline" className="w-full" onClick={requestLocation}>
                Retry GPS Capture
              </Button>
            )}
            <div className="space-y-2">
              <Label>Your Name</Label>
              <Input placeholder="Optional" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Phone Number</Label>
              <Input placeholder="For callback" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Describe the emergency *</Label>
              <Textarea
                placeholder="e.g., chest pain, road accident, difficulty breathing..."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                rows={3}
              />
            </div>
            <Button
              className="w-full"
              size="lg"
              onClick={() => {
                void handleSubmit();
              }}
              disabled={!symptoms.trim() || createEmergency.isPending || !location}
            >
              <AlertTriangle className="mr-2 h-4 w-4" /> Send Emergency Alert
            </Button>
          </div>
        )}

        {step === "analyzing" && (
          <div className="flex flex-col items-center gap-4 py-8">
            <div className="relative">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <Brain className="absolute inset-0 m-auto h-5 w-5 text-primary" />
            </div>
            <p className="font-display font-semibold">AI Analyzing Symptoms...</p>
            <p className="text-sm text-muted-foreground">Classifying severity and dispatching resources</p>
          </div>
        )}

        {step === "result" && result && (
          <div className="space-y-4">
            <div className={`rounded-lg border p-4 ${severityConfig[result.severity].bg}`}>
              <div className="mb-2 flex items-center gap-2">
                <CheckCircle className={`h-5 w-5 ${severityConfig[result.severity].color}`} />
                <span className={`font-display font-bold ${severityConfig[result.severity].color}`}>
                  {severityConfig[result.severity].label}
                </span>
              </div>
              <p className="text-sm">{result.reasoning}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Confidence: {result.confidence.toFixed(1)}%
              </p>
            </div>

            <div className="rounded-lg bg-secondary p-3 text-sm">
              <p className="font-semibold">Emergency ID: {emergencyId}</p>
              {result.severity === "high" && <p className="mt-1 text-primary">Ambulance dispatch has started.</p>}
              {result.severity === "medium" && <p className="mt-1 text-emergency-medium">Nearest hospital has been notified.</p>}
              {result.severity === "low" && <p className="mt-1 text-accent">First-aid guidance is available right away.</p>}
            </div>

            <div className="flex gap-2">
              {result.severity === "high" && (
                <Button className="flex-1" onClick={() => { handleClose(); navigate("/tracking"); }}>
                  Track Ambulance
                </Button>
              )}
              {result.severity === "low" && (
                <Button className="flex-1" variant="outline" onClick={() => { handleClose(); navigate("/first-aid"); }}>
                  View First Aid
                </Button>
              )}
              <Button variant="outline" className="flex-1" onClick={() => { handleClose(); navigate("/admin"); }}>
                View Dashboard
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
