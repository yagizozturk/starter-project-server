import { createServerClient } from "@/lib/supabase/server";
import type { Database } from "@/lib/supabase/types";

export class EventService {
  async getAllEvents(): Promise<Event[]> {
    const supabase = createServerClient();
    const { data, error } = await supabase.from("events").select("*");
    if (error) {
      throw error;
    }
    return data;
  }
}