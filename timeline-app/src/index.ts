import { fetchEvents } from "./fetcher.js"
import { renderTimeline } from "./renderer.js"
import { setupModal } from "./modal.js"

interface EventData {
  id: number
  title: string
  date: string
}

const events: EventData[] = fetchEvents()
renderTimeline(events)
setupModal()