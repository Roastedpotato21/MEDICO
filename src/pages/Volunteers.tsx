import { useState } from "react";
import { Bell, CheckCircle, MapPin, Shield, Users } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRegisterVolunteer, useVolunteers } from "@/hooks/use-medico-data";

export default function Volunteers() {
  const [registered, setRegistered] = useState(false);
  const [name, setName] = useState("");
  const [skill, setSkill] = useState("");
  const { data: volunteers = [], isLoading } = useVolunteers();
  const registerVolunteer = useRegisterVolunteer();

  async function handleRegister() {
    if (!name || !skill) return;

    try {
      await registerVolunteer.mutateAsync({ name, skill });
      setRegistered(true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to register volunteer.");
    }
  }

  return (
    <div className="container space-y-6 py-8">
      <div>
        <h1 className="font-display text-3xl font-bold">Volunteer Alert System</h1>
        <p className="text-muted-foreground">Register as a nearby helper and get notified during emergencies</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display">
              <Shield className="h-5 w-5 text-accent" /> Register as Volunteer
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!registered ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Skill / Certification</Label>
                  <Input
                    placeholder="e.g., CPR Certified, Nurse, Doctor"
                    value={skill}
                    onChange={(e) => setSkill(e.target.value)}
                  />
                </div>
                <Button
                  className="w-full"
                  onClick={() => {
                    void handleRegister();
                  }}
                  disabled={!name || !skill || registerVolunteer.isPending}
                >
                  <Users className="mr-2 h-4 w-4" /> Register
                </Button>
              </div>
            ) : (
              <div className="fade-in flex flex-col items-center gap-4 py-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                  <CheckCircle className="h-8 w-8 text-accent" />
                </div>
                <p className="font-display text-lg font-semibold">You're Registered!</p>
                <p className="text-center text-sm text-muted-foreground">
                  You'll be notified when emergencies happen nearby.
                </p>
                <Badge className="border-accent/20 bg-accent/10 text-accent">{skill}</Badge>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display">
              <Bell className="h-5 w-5 text-primary" /> Nearby Volunteers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {isLoading ? (
              <div className="text-sm text-muted-foreground">Loading volunteer network...</div>
            ) : (
              volunteers.map((volunteer) => (
                <div key={volunteer.id} className="flex items-center justify-between rounded-lg border p-3">
                  <div>
                    <p className="text-sm font-semibold">{volunteer.name}</p>
                    <p className="text-xs text-muted-foreground">{volunteer.skill}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" /> {volunteer.distance}
                    </span>
                    <Badge
                      variant="outline"
                      className={
                        volunteer.status === "notified"
                          ? "border-emergency-medium text-emergency-medium"
                          : "border-accent text-accent"
                      }
                    >
                      {volunteer.status}
                    </Badge>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
