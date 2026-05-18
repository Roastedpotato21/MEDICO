import { Bed, MapPin, Navigation, Phone } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCurrentLocation } from "@/hooks/use-current-location";
import { useHospitals } from "@/hooks/use-medico-data";

function HospitalCardSkeleton() {
  return (
    <Card className="animate-pulse">
      <CardContent className="space-y-4 p-6">
        <div className="space-y-2">
          <div className="h-5 w-2/3 rounded bg-muted" />
          <div className="h-4 w-full rounded bg-muted" />
          <div className="h-4 w-4/5 rounded bg-muted" />
        </div>
        <div className="flex gap-2">
          <div className="h-6 w-20 rounded-full bg-muted" />
          <div className="h-6 w-24 rounded-full bg-muted" />
          <div className="h-6 w-16 rounded-full bg-muted" />
        </div>
        <div className="flex justify-between gap-3">
          <div className="h-4 w-28 rounded bg-muted" />
          <div className="h-4 w-24 rounded bg-muted" />
        </div>
        <div className="h-9 w-full rounded bg-muted" />
      </CardContent>
    </Card>
  );
}

export default function Hospitals() {
  const {
    location,
    locationLabel,
    isLoading: isLocationLoading,
    isResolvingAddress,
    error: locationError,
    requestLocation,
  } = useCurrentLocation();
  const { data: hospitals = [], isLoading: isHospitalsLoading } = useHospitals(location);
  const isLoading = isLocationLoading || isHospitalsLoading;

  return (
    <div className="container space-y-6 py-8">
      <div>
        <h1 className="font-display text-3xl font-bold">Nearby Hospitals</h1>
        <p className="text-muted-foreground">
          {location
            ? `Hospitals nearest to your current location${locationLabel ? ` in ${locationLabel}` : ""}`
            : "Allow location access to view nearest hospitals from your exact position"}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {isLoading ? (
          <>
            <Card className="border-primary/20 bg-primary/5 md:col-span-2">
              <CardContent className="space-y-3 p-6">
                <div className="h-5 w-48 animate-pulse rounded bg-muted" />
                <div className="h-4 w-64 animate-pulse rounded bg-muted" />
                <div className="h-4 w-32 animate-pulse rounded bg-muted" />
              </CardContent>
            </Card>
            <HospitalCardSkeleton />
            <HospitalCardSkeleton />
          </>
        ) : locationError ? (
          <Card className="md:col-span-2">
            <CardContent className="space-y-3 p-6">
              <p className="font-medium">Location access is required to find nearby hospitals.</p>
              <p className="text-sm text-muted-foreground">{locationError}</p>
              <Button variant="outline" onClick={requestLocation}>
                Retry Location Access
              </Button>
            </CardContent>
          </Card>
        ) : hospitals.length === 0 ? (
          <Card className="md:col-span-2">
            <CardContent className="p-6 text-sm text-muted-foreground">
              No hospitals found near your current location.
            </CardContent>
          </Card>
        ) : (
          <>
            {location && (
              <Card className="border-primary/20 bg-primary/5 md:col-span-2">
                <CardContent className="space-y-4 p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-display text-lg font-semibold">Your Current Location</h3>
                      <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" />
                        {locationLabel ?? (isResolvingAddress ? "Finding your area..." : "Exact location captured")}
                      </p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
                      </p>
                    </div>
                    <Badge variant="outline" className="shrink-0 border-primary text-primary">
                      Live GPS
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            )}

            {hospitals.map((hospital) => (
              <Card key={hospital.id} className="transition-all hover:-translate-y-0.5 hover:shadow-lg">
                <CardContent className="space-y-4 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold">{hospital.name}</h3>
                      <p className="mt-1 flex items-start gap-1 text-sm text-muted-foreground">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span className="line-clamp-2">{hospital.address}</span>
                      </p>
                    </div>
                    <Badge variant="outline" className="shrink-0 border-accent text-accent">
                      <Navigation className="mr-1 h-3 w-3" /> {hospital.distance}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {hospital.specialties.map((specialty) => (
                      <Badge key={specialty} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Bed className="h-4 w-4" /> {hospital.beds} beds available
                    </span>
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Phone className="h-4 w-4" /> {hospital.phone}
                    </span>
                  </div>

                  <Button variant="outline" className="w-full" size="sm" asChild>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${hospital.location.lat},${hospital.location.lng}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Navigation className="mr-2 h-4 w-4" /> Get Directions
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
