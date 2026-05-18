import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createEmergencyRequest,
  isSupabaseConfigured,
  listAmbulances,
  listEmergencies,
  listHospitals,
  listVolunteers,
  registerVolunteer,
  updateEmergencyRecord,
  type EmergencyInput,
  type EmergencyRequest,
  type Coordinates,
  type VolunteerInput,
} from "@/lib/emergency-store";

const liveRefreshMs = isSupabaseConfigured ? 5000 : false;
const HOSPITALS_CACHE_PREFIX = "medico:hospitals:";
const HOSPITALS_CACHE_TTL_MS = 5 * 60_000;

interface HospitalCacheEntry {
  data: Awaited<ReturnType<typeof listHospitals>>;
  updatedAt: number;
}

function getHospitalsCacheKey(location: Coordinates) {
  return `${HOSPITALS_CACHE_PREFIX}${location.lat.toFixed(3)}:${location.lng.toFixed(3)}`;
}

function readCachedHospitals(location: Coordinates | null): HospitalCacheEntry | null {
  if (!location) return null;

  try {
    const raw = localStorage.getItem(getHospitalsCacheKey(location));
    if (!raw) return null;

    const parsed = JSON.parse(raw) as HospitalCacheEntry;
    if (Date.now() - parsed.updatedAt > HOSPITALS_CACHE_TTL_MS) {
      localStorage.removeItem(getHospitalsCacheKey(location));
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

function writeCachedHospitals(
  location: Coordinates,
  hospitals: Awaited<ReturnType<typeof listHospitals>>,
) {
  try {
    localStorage.setItem(
      getHospitalsCacheKey(location),
      JSON.stringify({
        data: hospitals,
        updatedAt: Date.now(),
      } satisfies HospitalCacheEntry),
    );
  } catch {
    // Ignore localStorage failures and keep query cache in memory.
  }
}

export function useEmergencies() {
  return useQuery({
    queryKey: ["emergencies"],
    queryFn: listEmergencies,
    refetchInterval: liveRefreshMs,
  });
}

export function useAmbulances() {
  return useQuery({
    queryKey: ["ambulances"],
    queryFn: listAmbulances,
    refetchInterval: liveRefreshMs,
  });
}

export function useHospitals(location: Coordinates | null) {
  const cachedHospitals = readCachedHospitals(location);

  return useQuery({
    queryKey: ["hospitals", location?.lat, location?.lng],
    queryFn: async () => {
      const hospitals = await listHospitals(location ?? undefined);
      if (location) {
        writeCachedHospitals(location, hospitals);
      }
      return hospitals;
    },
    enabled: Boolean(location),
    staleTime: 60_000,
    initialData: cachedHospitals?.data,
    initialDataUpdatedAt: cachedHospitals?.updatedAt,
  });
}

export function useVolunteers() {
  return useQuery({
    queryKey: ["volunteers"],
    queryFn: listVolunteers,
    refetchInterval: liveRefreshMs,
  });
}

export function useCreateEmergency() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: EmergencyInput) => createEmergencyRequest(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["emergencies"] });
      void queryClient.invalidateQueries({ queryKey: ["ambulances"] });
    },
  });
}

export function useUpdateEmergency() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      update,
    }: {
      id: string;
      update: Partial<EmergencyRequest>;
    }) => updateEmergencyRecord(id, update),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["emergencies"] });
      void queryClient.invalidateQueries({ queryKey: ["ambulances"] });
    },
  });
}

export function useRegisterVolunteer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: VolunteerInput) => registerVolunteer(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["volunteers"] });
    },
  });
}
