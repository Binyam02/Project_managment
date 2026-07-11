import { useState } from 'react';
import './Calendar.css';

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Mock data to match the design (May 2025 mockup)
const calendarDays = [
  { date: 27, isPrevMonth: true },
  { date: 28, isPrevMonth: true },
  { date: 29, isPrevMonth: true },
  { date: 30, isPrevMonth: true },
  { date: 31, isPrevMonth: true },
  { date: 1 }, 
  { date: 2 },
  { date: 3 }, 
  { date: 4, event: { title: 'Team Meeting', time: '10:00 AM', color: 'blue' } }, 
  { date: 5 }, 
  { date: 6 }, 
  { date: 7 }, 
  { date: 8, event: { title: 'Project Review', time: '11:00 AM', color: 'green' } }, 
  { date: 9 },
  { date: 10 }, 
  { date: 11 }, 
  { date: 12, event: { title: 'Design Meeting', time: '2:00 PM', color: 'purple' } }, 
  { date: 13 }, 
  { date: 14 }, 
  { date: 15 }, 
  { date: 16 },
  { date: 17 }, 
  { date: 18 }, 
  { date: 19 }, 
  { date: 20, event: { title: 'Deadline', subtitle: 'Website Redesign', color: 'red' } }, 
  { date: 21 }, 
  { date: 22 }, 
  { date: 23 },
  { date: 24 }, 
  { date: 25 }, 
  { date: 26 }, 
  { date: 27 }, 
  { date: 28 }, 
  { date: 29 }, 
  { date: 30 }
];
;

const weekDays = [
  { date: 18, dayName: 'Sun' },
  { date: 19, dayName: 'Mon' },
  { date: 20, dayName: 'Tue', event: { title: 'Deadline', subtitle: 'Website Redesign', color: 'red' } },
  { date: 21, dayName: 'Wed' },
  { date: 22, dayName: 'Thu' },
  { date: 23, dayName: 'Fri' },
  { date: 24, dayName: 'Sat' },
];

const dayHours = [
  { time: '09:00 AM' },
  { time: '10:00 AM', event: { title: 'Team Meeting', color: 'blue' } },
  { time: '11:00 AM' },
  { time: '12:00 PM', event: { title: 'Lunch Break', color: 'green' } },
  { time: '01:00 PM' },
  { time: '02:00 PM', event: { title: 'Design Meeting', color: 'purple' } },
  { time: '03:00 PM' },
  { time: '04:00 PM' },
];

export const Calendar = () => {
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');
  return (
    <div className="calendar-card card">
      <div className="calendar-header">
        <div className="calendar-title-group">
          <h2>Calendar</h2>
          <button className="btn-today">Today</button>
          <div className="calendar-nav">
            <button>&lt;</button>
            <button>&gt;</button>
          </div>
          <span className="calendar-month">
            {view === 'month' ? 'May 2025' : view === 'week' ? 'May 18 - 24, 2025' : 'May 20, 2025'}
          </span>
        </div>
        
        <div className="calendar-view-toggles">
          <button className={view === 'month' ? 'active' : ''} onClick={() => setView('month')}>Month</button>
          <button className={view === 'week' ? 'active' : ''} onClick={() => setView('week')}>Week</button>
          <button className={view === 'day' ? 'active' : ''} onClick={() => setView('day')}>Day</button>
        </div>
      </div>

      {view === 'month' && (
        <div className="calendar-grid">
          <div className="calendar-days-header">
            {daysOfWeek.map(day => (
              <div key={day} className="day-name">{day}</div>
            ))}
          </div>
          
          <div className="calendar-days-body">
            {calendarDays.map((day, idx) => (
              <div 
                key={idx} 
                className={`calendar-cell ${day.isPrevMonth ? 'prev-month' : ''}`}
                onClick={() => setView('day')}
                style={{ cursor: 'pointer' }}
              >
                <span className="cell-date">{day.date}</span>
                {day.event && (
                  <div className={`calendar-event event-${day.event.color}`}>
                    <span className="event-title">{day.event.title}</span>
                    {(day.event.time || day.event.subtitle) && (
                      <span className="event-subtitle">{day.event.time || day.event.subtitle}</span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'week' && (
        <div className="calendar-grid week-view">
          <div className="calendar-days-header">
            {weekDays.map(day => (
              <div key={day.date} className="day-name">{day.dayName} {day.date}</div>
            ))}
          </div>
          <div className="calendar-days-body" style={{ gridTemplateRows: '200px' }}>
            {weekDays.map((day, idx) => (
              <div 
                key={idx} 
                className="calendar-cell"
                onClick={() => setView('day')}
                style={{ cursor: 'pointer' }}
              >
                {day.event && (
                  <div className={`calendar-event event-${day.event.color}`}>
                    <span className="event-title">{day.event.title}</span>
                    {day.event.subtitle && (
                      <span className="event-subtitle">{day.event.subtitle}</span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'day' && (
        <div className="calendar-day-view">
          {dayHours.map((hour, idx) => (
            <div key={idx} className="day-hour-row">
              <div className="hour-label">{hour.time}</div>
              <div className="hour-content">
                {hour.event && (
                  <div className={`calendar-event event-${hour.event.color}`}>
                    <span className="event-title">{hour.event.title}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
