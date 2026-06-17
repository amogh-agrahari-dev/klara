'use client';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

export default function CalendarView() {
  const handleDateClick = (e) => {
    // Open your custom Next.js modal here to add an event
    alert('Date clicked: ' + e.dateStr);
  };

  return (
    <div className="p-4 bg-white max-w-6xl mx-auto opacity-80">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek" // Week view like Google Calendar
        editable={true}
        selectable={true}
        dateClick={handleDateClick}
        height={450}
        
        events={[
          { title: 'Project Synapse Sync', start: '2026-06-16T10:00:00', end: '2026-06-16T11:30:00' }
        ]}
      />
    </div>
  );
}