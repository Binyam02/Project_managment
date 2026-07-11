import React from 'react';
import './Calander.css';
import { DashboardLayout } from '../../layouts/DashboardLayout';

interface CalanderProps {
  onLogout: () => void;
  onNavigate?: (view: string) => void;
}

interface CalendarEvent {
  id: string;
  title: string;
  time?: string;
  color: 'blue' | 'green' | 'purple' | 'red';
}

interface CalendarDay {
  date: number;
  isCurrentMonth: boolean;
  events: CalendarEvent[];
}

export const Calander: React.FC<CalanderProps> = ({ onLogout }) => {
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Generating a static month (May 2025) matching the design
  const calendarDays: CalendarDay[] = [];
  
  // Previous month days
  const prevMonthDays = [27, 28, 29, 30];
  prevMonthDays.forEach(date => calendarDays.push({ date, isCurrentMonth: false, events: [] }));
  
  // Current month days (May has 31 days)
  for (let i = 1; i <= 31; i++) {
    const events: CalendarEvent[] = [];
    if (i === 4) {
      events.push({ id: 'e1', title: 'Team Meeting', time: '10:00 AM', color: 'blue' });
    }
    if (i === 9) {
      events.push({ id: 'e2', title: 'Project Review', time: '11:00 AM', color: 'green' });
    }
    if (i === 13) {
      events.push({ id: 'e3', title: 'Design Meeting', time: '2:00 PM', color: 'purple' });
    }
    if (i === 20) {
      events.push({ id: 'e4', title: 'Deadline\nWebsite Redesign', color: 'red' });
    }
    
    calendarDays.push({ date: i, isCurrentMonth: true, events });
  }

  // Next month days to fill the grid (35 cells total)
  // 4 + 31 = 35, exactly 5 weeks. 
  // Wait, the design has 5 weeks. Let's add 6th week just in case or just stick to 35.
  // The design shows rows ending at May 31 (Sat), so exactly 35 cells.

  const getEventClass = (color: string) => `calendar-event event-${color}`;

  return (
    <DashboardLayout onLogout={onLogout}>
      <div className="calendar-container">
        
        {/* Header Controls */}
        <div className="calendar-header">
          <div className="calendar-header-left">
            <h1 className="calendar-title">Calendar</h1>
            
            <div className="calendar-nav-group">
              <button className="calendar-btn today-btn">Today</button>
              <div className="calendar-arrows">
                <button className="calendar-btn arrow-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
                <button className="calendar-btn arrow-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>
              <h2 className="calendar-current-month">May 2025</h2>
            </div>
          </div>
          
          <div className="calendar-view-toggle">
            <button className="view-toggle-btn active">Month</button>
            <button className="view-toggle-btn">Week</button>
            <button className="view-toggle-btn">Day</button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="calendar-grid-wrapper">
          <div className="calendar-days-header">
            {daysOfWeek.map(day => (
              <div key={day} className="day-name">{day}</div>
            ))}
          </div>
          
          <div className="calendar-grid">
            {calendarDays.map((day, index) => (
              <div key={index} className={`calendar-cell ${!day.isCurrentMonth ? 'other-month' : ''}`}>
                <span className="cell-date">{day.date}</span>
                <div className="cell-events">
                  {day.events.map(event => (
                    <div key={event.id} className={getEventClass(event.color)}>
                      <span className="event-title">{event.title}</span>
                      {event.time && <span className="event-time">{event.time}</span>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </DashboardLayout>
  );
};
