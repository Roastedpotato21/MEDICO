import { Database, WifiOff } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { isSupabaseConfigured } from "@/lib/supabase";

export default function BackendModeBadge() {
  if (isSupabaseConfigured) {
    return (
      <Badge variant="outline" className="hidden lg:inline-flex border-accent/30 text-accent">
        <Database className="mr-1 h-3 w-3" />
        Supabase Live
      </Badge>
    );
  }

  return (
    <Badge variant="outline" className="hidden lg:inline-flex border-orange-200 text-emergency-medium">
      <WifiOff className="mr-1 h-3 w-3" />
      Demo Data Mode
    </Badge>
  );
}
