import { isSupabaseConfigured, supabase } from "@/lib/supabase";

export type Severity = "high" | "medium" | "low";
export type EmergencyStatus =
  | "pending"
  | "dispatched"
  | "en-route"
  | "arrived"
  | "resolved"
  | "rejected";

export interface EmergencyRequest {
  id: string;
  patientName: string;
  phone: string;
  symptoms: string;
  severity: Severity;
  status: EmergencyStatus;
  location: { lat: number; lng: number };
  address: string;
  timestamp: string;
  assignedAmbulance?: string;
  triageReasoning?: string;
  triageConfidence?: number;
}

export interface EmergencyInput {
  patientName: string;
  phone: string;
  symptoms: string;
  severity: Severity;
  address: string;
  location: { lat: number; lng: number };
  triageReasoning?: string;
  triageConfidence?: number;
}

export interface Ambulance {
  id: string;
  name: string;
  driver: string;
  phone: string;
  location: { lat: number; lng: number };
  status: "available" | "dispatched" | "en-route" | "busy";
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  distance: string;
  beds: number;
  specialties: string[];
  phone: string;
  location: { lat: number; lng: number };
}

export interface Volunteer {
  id: string;
  name: string;
  skill: string;
  distance: string;
  status: "active" | "notified";
}

export interface VolunteerInput {
  name: string;
  skill: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

interface EmergencyRow {
  id: string;
  patient_name: string;
  phone: string;
  symptoms: string;
  severity: Severity;
  status: EmergencyStatus;
  latitude: number;
  longitude: number;
  address: string;
  assigned_ambulance_id: string | null;
  triage_reasoning: string | null;
  triage_confidence: number | null;
  created_at: string;
}

interface AmbulanceRow {
  id: string;
  name: string;
  driver_name: string;
  phone: string;
  latitude: number;
  longitude: number;
  status: Ambulance["status"];
}

interface HospitalRow {
  id: string;
  name: string;
  address: string;
  phone: string;
  distance_km: number;
  beds: number;
  specialties: string[];
  latitude: number;
  longitude: number;
}

interface VolunteerRow {
  id: string;
  name: string;
  skill: string;
  distance_km: number;
  status: Volunteer["status"];
}

const demoHospitals: Hospital[] = [
  {
    id: "1",
    name: "City General Hospital",
    address: "123 Medical Ave",
    distance: "2.3 km",
    beds: 45,
    specialties: ["Emergency", "Cardiology", "Trauma"],
    phone: "+1-555-0101",
    location: { lat: 28.6139, lng: 77.209 },
  },
  {
    id: "2",
    name: "St. Mary's Medical Center",
    address: "456 Health Blvd",
    distance: "3.8 km",
    beds: 32,
    specialties: ["Neurology", "Orthopedics", "Emergency"],
    phone: "+1-555-0102",
    location: { lat: 28.62, lng: 77.215 },
  },
  {
    id: "3",
    name: "Metro Emergency Hospital",
    address: "789 Care Street",
    distance: "5.1 km",
    beds: 28,
    specialties: ["Burns", "Pediatrics", "Emergency"],
    phone: "+1-555-0103",
    location: { lat: 28.605, lng: 77.22 },
  },
  {
    id: "4",
    name: "Apollo Trauma Center",
    address: "321 Rescue Rd",
    distance: "6.7 km",
    beds: 60,
    specialties: ["Trauma", "Surgery", "ICU"],
    phone: "+1-555-0104",
    location: { lat: 28.63, lng: 77.195 },
  },
];

let demoAmbulances: Ambulance[] = [
  {
    id: "AMB-001",
    name: "Unit Alpha",
    driver: "Rajesh Kumar",
    phone: "+91-9876543210",
    location: { lat: 28.61, lng: 77.205 },
    status: "available",
  },
  {
    id: "AMB-002",
    name: "Unit Bravo",
    driver: "Priya Singh",
    phone: "+91-9876543211",
    location: { lat: 28.618, lng: 77.212 },
    status: "available",
  },
  {
    id: "AMB-003",
    name: "Unit Charlie",
    driver: "Amit Patel",
    phone: "+91-9876543212",
    location: { lat: 28.625, lng: 77.2 },
    status: "busy",
  },
];

let demoVolunteers: Volunteer[] = [
  { id: "1", name: "Dr. Anita Sharma", skill: "Doctor", distance: "0.5 km", status: "active" },
  { id: "2", name: "Vikram Mehta", skill: "First Responder", distance: "1.2 km", status: "active" },
  { id: "3", name: "Sneha Gupta", skill: "Nurse", distance: "2.0 km", status: "notified" },
  { id: "4", name: "Rahul Verma", skill: "CPR Certified", distance: "3.1 km", status: "active" },
];

let demoEmergencies: EmergencyRequest[] = [];

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function formatDistance(distanceKm: number) {
  return `${distanceKm.toFixed(1)} km`;
}

function toRadians(degrees: number) {
  return (degrees * Math.PI) / 180;
}

function calculateDistanceKm(a: Coordinates, b: Coordinates) {
  const earthRadiusKm = 6371;
  const deltaLat = toRadians(b.lat - a.lat);
  const deltaLng = toRadians(b.lng - a.lng);
  const lat1 = toRadians(a.lat);
  const lat2 = toRadians(b.lat);
  const haversine =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLng / 2) * Math.sin(deltaLng / 2);

  return 2 * earthRadiusKm * Math.asin(Math.sqrt(haversine));
}

function mapEmergencyRow(row: EmergencyRow): EmergencyRequest {
  return {
    id: row.id,
    patientName: row.patient_name,
    phone: row.phone,
    symptoms: row.symptoms,
    severity: row.severity,
    status: row.status,
    location: { lat: row.latitude, lng: row.longitude },
    address: row.address,
    timestamp: row.created_at,
    assignedAmbulance: row.assigned_ambulance_id ?? undefined,
    triageReasoning: row.triage_reasoning ?? undefined,
    triageConfidence: row.triage_confidence ?? undefined,
  };
}

function mapAmbulanceRow(row: AmbulanceRow): Ambulance {
  return {
    id: row.id,
    name: row.name,
    driver: row.driver_name,
    phone: row.phone,
    status: row.status,
    location: { lat: row.latitude, lng: row.longitude },
  };
}

function mapHospitalRow(row: HospitalRow): Hospital {
  return {
    id: row.id,
    name: row.name,
    address: row.address,
    phone: row.phone,
    beds: row.beds,
    specialties: row.specialties,
    distance: formatDistance(Number(row.distance_km)),
    location: { lat: row.latitude, lng: row.longitude },
  };
}

function sortHospitalsByDistance(
  hospitals: Hospital[],
  fromLocation: Coordinates,
) {
  return hospitals
    .map((hospital) => {
      const distanceKm = calculateDistanceKm(fromLocation, hospital.location);
      return {
        ...hospital,
        distanceKm,
        distance: formatDistance(distanceKm),
      };
    })
    .sort((firstHospital, secondHospital) => firstHospital.distanceKm - secondHospital.distanceKm)
    .map(({ distanceKm: _distanceKm, ...hospital }) => hospital);
}

function mapVolunteerRow(row: VolunteerRow): Volunteer {
  return {
    id: row.id,
    name: row.name,
    skill: row.skill,
    distance: formatDistance(Number(row.distance_km)),
    status: row.status,
  };
}

function requireSupabase() {
  if (!supabase) {
    throw new Error("Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to use the live backend.");
  }

  return supabase;
}

function getAmbulanceStatusForEmergency(status: EmergencyStatus): Ambulance["status"] {
  if (status === "dispatched") return "dispatched";
  if (status === "en-route") return "en-route";
  if (status === "arrived") return "busy";
  return "available";
}

async function setAmbulanceStatus(id: string | undefined, status: Ambulance["status"]) {
  if (!id) return;

  if (!isSupabaseConfigured) {
    demoAmbulances = demoAmbulances.map((ambulance) =>
      ambulance.id === id ? { ...ambulance, status } : ambulance,
    );
    return;
  }

  const client = requireSupabase();
  const { error } = await client.from("ambulances").update({ status }).eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

async function getAvailableAmbulanceId() {
  if (!isSupabaseConfigured) {
    return demoAmbulances.find((ambulance) => ambulance.status === "available")?.id;
  }

  const client = requireSupabase();
  const { data, error } = await client
    .from("ambulances")
    .select("id")
    .eq("status", "available")
    .order("id", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data?.id;
}

async function getEmergencyById(id: string) {
  if (!isSupabaseConfigured) {
    return demoEmergencies.find((emergency) => emergency.id === id);
  }

  const client = requireSupabase();
  const { data, error } = await client
    .from("emergency_requests")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapEmergencyRow(data as EmergencyRow);
}

export function classifySeverity(symptoms: string): {
  severity: Severity;
  confidence: number;
  reasoning: string;
} {
  const lower = symptoms.toLowerCase();
  const highKeywords = [
    "chest pain",
    "heart attack",
    "stroke",
    "unconscious",
    "not breathing",
    "severe bleeding",
    "accident",
    "crash",
    "seizure",
    "choking",
  ];
  const medKeywords = [
    "fracture",
    "broken",
    "burn",
    "high fever",
    "difficulty breathing",
    "allergic reaction",
    "vomiting blood",
    "head injury",
    "fall",
  ];

  for (const keyword of highKeywords) {
    if (lower.includes(keyword)) {
      return {
        severity: "high",
        confidence: 92 + Math.random() * 6,
        reasoning: `Detected critical symptom: "${keyword}". Immediate intervention required.`,
      };
    }
  }

  for (const keyword of medKeywords) {
    if (lower.includes(keyword)) {
      return {
        severity: "medium",
        confidence: 78 + Math.random() * 15,
        reasoning: `Detected concerning symptom: "${keyword}". Medical attention recommended.`,
      };
    }
  }

  return {
    severity: "low",
    confidence: 65 + Math.random() * 20,
    reasoning: "No critical symptoms detected. First-aid guidance recommended.",
  };
}

export function generateId() {
  return `EMG-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

export async function listEmergencies() {
  if (!isSupabaseConfigured) {
    return clone(demoEmergencies);
  }

  const client = requireSupabase();
  const { data, error } = await client
    .from("emergency_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data as EmergencyRow[]).map(mapEmergencyRow);
}

export async function listAmbulances() {
  if (!isSupabaseConfigured) {
    return clone(demoAmbulances);
  }

  const client = requireSupabase();
  const { data, error } = await client
    .from("ambulances")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data as AmbulanceRow[]).map(mapAmbulanceRow);
}

export async function listHospitals(fromLocation?: Coordinates) {
  if (!fromLocation) {
    return [];
  }

  if (!isSupabaseConfigured) {
    return sortHospitalsByDistance(clone(demoHospitals), fromLocation);
  }

  const client = requireSupabase();
  const { data, error } = await client
    .from("hospitals")
    .select("*")
    .order("distance_km", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return sortHospitalsByDistance((data as HospitalRow[]).map(mapHospitalRow), fromLocation);
}

export async function listVolunteers() {
  if (!isSupabaseConfigured) {
    return clone(demoVolunteers);
  }

  const client = requireSupabase();
  const { data, error } = await client
    .from("volunteers")
    .select("*")
    .order("distance_km", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data as VolunteerRow[]).map(mapVolunteerRow);
}

export async function createEmergencyRequest(input: EmergencyInput) {
  const assignedAmbulance =
    input.severity === "high" ? await getAvailableAmbulanceId() : undefined;
  const nextStatus: EmergencyStatus = assignedAmbulance ? "dispatched" : "pending";

  if (!isSupabaseConfigured) {
    const nextEmergency: EmergencyRequest = {
      id: generateId(),
      patientName: input.patientName || "Anonymous",
      phone: input.phone || "N/A",
      symptoms: input.symptoms,
      severity: input.severity,
      status: nextStatus,
      location: input.location,
      address: input.address,
      timestamp: new Date().toISOString(),
      assignedAmbulance,
      triageReasoning: input.triageReasoning,
      triageConfidence: input.triageConfidence,
    };

    demoEmergencies = [nextEmergency, ...demoEmergencies];
    await setAmbulanceStatus(assignedAmbulance, getAmbulanceStatusForEmergency(nextStatus));
    return clone(nextEmergency);
  }

  const client = requireSupabase();
  const emergencyId = generateId();
  const { data, error } = await client
    .from("emergency_requests")
    .insert({
      id: emergencyId,
      patient_name: input.patientName || "Anonymous",
      phone: input.phone || "N/A",
      symptoms: input.symptoms,
      severity: input.severity,
      status: nextStatus,
      latitude: input.location.lat,
      longitude: input.location.lng,
      address: input.address,
      assigned_ambulance_id: assignedAmbulance ?? null,
      triage_reasoning: input.triageReasoning ?? null,
      triage_confidence: input.triageConfidence ?? null,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  await setAmbulanceStatus(assignedAmbulance, getAmbulanceStatusForEmergency(nextStatus));
  return mapEmergencyRow(data as EmergencyRow);
}

export async function updateEmergencyRecord(
  id: string,
  update: Partial<EmergencyRequest>,
) {
  const current = await getEmergencyById(id);

  if (!current) {
    throw new Error("Emergency request not found.");
  }

  let assignedAmbulance = update.assignedAmbulance ?? current.assignedAmbulance;
  const status = update.status ?? current.status;

  if (status === "dispatched" && !assignedAmbulance) {
    assignedAmbulance = await getAvailableAmbulanceId();
    if (!assignedAmbulance) {
      throw new Error("No available ambulance found for dispatch.");
    }
  }

  if (!isSupabaseConfigured) {
    const nextEmergency: EmergencyRequest = {
      ...current,
      ...update,
      status,
      assignedAmbulance,
    };

    demoEmergencies = demoEmergencies.map((emergency) =>
      emergency.id === id ? nextEmergency : emergency,
    );

    if (
      current.assignedAmbulance &&
      (status === "resolved" || status === "rejected" || current.assignedAmbulance !== assignedAmbulance)
    ) {
      await setAmbulanceStatus(current.assignedAmbulance, "available");
    }

    if (assignedAmbulance && status !== "resolved" && status !== "rejected") {
      await setAmbulanceStatus(assignedAmbulance, getAmbulanceStatusForEmergency(status));
    }

    return clone(nextEmergency);
  }

  const client = requireSupabase();
  const { data, error } = await client
    .from("emergency_requests")
    .update({
      patient_name: update.patientName ?? current.patientName,
      phone: update.phone ?? current.phone,
      symptoms: update.symptoms ?? current.symptoms,
      severity: update.severity ?? current.severity,
      status,
      latitude: update.location?.lat ?? current.location.lat,
      longitude: update.location?.lng ?? current.location.lng,
      address: update.address ?? current.address,
      assigned_ambulance_id: assignedAmbulance ?? null,
      triage_reasoning: update.triageReasoning ?? current.triageReasoning ?? null,
      triage_confidence: update.triageConfidence ?? current.triageConfidence ?? null,
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  if (
    current.assignedAmbulance &&
    (status === "resolved" || status === "rejected" || current.assignedAmbulance !== assignedAmbulance)
  ) {
    await setAmbulanceStatus(current.assignedAmbulance, "available");
  }

  if (assignedAmbulance && status !== "resolved" && status !== "rejected") {
    await setAmbulanceStatus(assignedAmbulance, getAmbulanceStatusForEmergency(status));
  }

  return mapEmergencyRow(data as EmergencyRow);
}

export async function registerVolunteer(input: VolunteerInput) {
  if (!isSupabaseConfigured) {
    const nextVolunteer: Volunteer = {
      id: crypto.randomUUID(),
      name: input.name,
      skill: input.skill,
      distance: "0.3 km",
      status: "active",
    };

    demoVolunteers = [nextVolunteer, ...demoVolunteers];
    return clone(nextVolunteer);
  }

  const client = requireSupabase();
  const { data, error } = await client
    .from("volunteers")
    .insert({
      name: input.name,
      skill: input.skill,
      distance_km: 0.3,
      status: "active",
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapVolunteerRow(data as VolunteerRow);
}

export { isSupabaseConfigured };
