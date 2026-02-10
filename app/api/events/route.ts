import { NextResponse } from "next/server";
import { EventService } from "@/app/services/event-service";


export async function GET() {
  const eventService = new EventService();

  const events = await eventService.getAllEvents();

  return NextResponse.json(events);
}