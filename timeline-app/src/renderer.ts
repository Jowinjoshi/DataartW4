interface EventData {
  id: number
  title: string
  date: string
}

export function renderTimeline(events: EventData[]) {
  const timeline = document.getElementById("timeline")
  if (!timeline) return
  events.forEach(e => {
    const div = document.createElement("div")
    div.className = "event-marker"
    div.textContent = e.title + " (" + e.date + ")"
    timeline.appendChild(div)
  })
}
