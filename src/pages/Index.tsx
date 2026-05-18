import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Phone, MapPin, Shield, Heart, Zap, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import SOSDialog from '@/components/SOSDialog';

export default function Index() {
  const [sosOpen, setSosOpen] = useState(false);
  const navigate = useNavigate();

  const features = [
    { icon: Zap, title: 'AI Triage', desc: 'Instant severity classification', color: 'text-emergency-high' },
    { icon: MapPin, title: 'Live Tracking', desc: 'Real-time ambulance tracking', color: 'text-primary' },
    { icon: Heart, title: 'First Aid', desc: 'Step-by-step guidance', color: 'text-accent' },
    { icon: Shield, title: 'Smart Dispatch', desc: 'Nearest ambulance routing', color: 'text-emergency-medium' },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-emergency-bg via-background to-background" />
        <div className="absolute top-20 right-10 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-10 left-10 h-48 w-48 rounded-full bg-accent/5 blur-3xl" />

        <div className="container relative flex flex-col items-center gap-8 text-center">
          <div className="fade-in flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm text-muted-foreground">
            <Activity className="h-4 w-4 text-primary" />
            AI-Powered Emergency Response
          </div>

          <h1 className="fade-in max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Every Second Counts.<br />
            <span className="text-primary">We Make Them Count More.</span>
          </h1>

          <p className="fade-in max-w-xl text-lg text-muted-foreground">
            Smart emergency detection, instant ambulance dispatch, and real-time tracking - all in one platform.
          </p>

          <button
            onClick={() => setSosOpen(true)}
            className="slide-up group relative mt-4 flex h-40 w-40 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl sos-pulse transition-transform hover:scale-105 active:scale-95"
          >
            <div className="flex flex-col items-center gap-1">
              <AlertTriangle className="h-10 w-10" />
              <span className="font-display text-2xl font-bold">SOS</span>
            </div>
          </button>

          <p className="text-sm text-muted-foreground">Tap for emergency assistance</p>

          <div className="mt-4 flex gap-3">
            <Button variant="outline" size="lg" onClick={() => navigate('/first-aid')}>
              <Heart className="mr-2 h-4 w-4" /> First Aid Guide
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/hospitals')}>
              <Phone className="mr-2 h-4 w-4" /> Find Hospital
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc, color }) => (
            <Card key={title} className="group transition-all hover:-translate-y-1 hover:shadow-lg">
              <CardContent className="flex flex-col gap-3 p-6">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-secondary ${color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <SOSDialog open={sosOpen} onOpenChange={setSosOpen} />
    </div>
  );
}
