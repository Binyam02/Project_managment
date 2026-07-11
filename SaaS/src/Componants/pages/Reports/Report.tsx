import React from 'react';
import './Report.css';
import { Button } from '../../Button/Button';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { Chart } from '../../Chart/Chart';
import type { ChartData } from '../../Chart/Chart';

interface ReportProps {
  onLogout: () => void;
  onNavigate?: (view: string) => void;
}

const productivityData: ChartData[] = [
  { label: 'Mon', value: 45 },
  { label: 'Tue', value: 65 },
  { label: 'Wed', value: 85 },
  { label: 'Thu', value: 50 },
  { label: 'Fri', value: 75 },
  { label: 'Sat', value: 30 },
  { label: 'Sun', value: 25 },
];

const generatedReports = [
  { id: '1', name: 'Q2 Performance Review', type: 'PDF', date: 'May 20, 2025', size: '2.4 MB' },
  { id: '2', name: 'Monthly Financials', type: 'CSV', date: 'May 01, 2025', size: '1.1 MB' },
  { id: '3', name: 'User Engagement Analytics', type: 'PDF', date: 'Apr 28, 2025', size: '4.8 MB' },
  { id: '4', name: 'Server Uptime Log', type: 'XLSX', date: 'Apr 15, 2025', size: '850 KB' },
];

export const Report: React.FC<ReportProps> = ({ onLogout }) => {
  return (
    <DashboardLayout onLogout={onLogout}>
      <div className="report-page-header">
        <div>
          <h1 className="report-page-title">Reports & Analytics</h1>
          <p className="report-page-subtitle">Track your team's performance and system metrics.</p>
        </div>
        <Button variant="primary" size="md">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 18, height: 18, marginRight: 8 }}>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Export Data
        </Button>
      </div>

      {/* Summary Metrics */}
      <div className="report-metrics-grid">
        <div className="report-metric-card">
          <div className="metric-icon blue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
            </svg>
          </div>
          <div className="metric-info">
            <h3 className="metric-value">84.5%</h3>
            <p className="metric-label">Avg. Task Completion</p>
          </div>
          <span className="metric-trend positive">+4.2%</span>
        </div>
        
        <div className="report-metric-card">
          <div className="metric-icon purple">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <div className="metric-info">
            <h3 className="metric-value">1,240h</h3>
            <p className="metric-label">Total Time Logged</p>
          </div>
          <span className="metric-trend positive">+12.5%</span>
        </div>

        <div className="report-metric-card">
          <div className="metric-icon orange">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </div>
          <div className="metric-info">
            <h3 className="metric-value">48</h3>
            <p className="metric-label">Active Users</p>
          </div>
          <span className="metric-trend negative">-2.1%</span>
        </div>
      </div>

      {/* Chart Section */}
      <div className="report-chart-section">
        <div className="report-section-header">
          <h2 className="report-section-title">Weekly Productivity Trend</h2>
          <select className="report-filter-select">
            <option>This Week</option>
            <option>Last Week</option>
            <option>This Month</option>
          </select>
        </div>
        <div className="report-chart-wrapper">
          <Chart data={productivityData} />
        </div>
      </div>

      {/* Generated Reports Table */}
      <div className="report-list-section">
        <h2 className="report-section-title">Generated Reports</h2>
        <div className="report-table-container">
          <table className="report-table">
            <thead>
              <tr>
                <th>Report Name</th>
                <th>Format</th>
                <th>Date Generated</th>
                <th>Size</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {generatedReports.map(report => (
                <tr key={report.id}>
                  <td>
                    <div className="report-name-cell">
                      <svg viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                        <polyline points="10 9 9 9 8 9"></polyline>
                      </svg>
                      {report.name}
                    </div>
                  </td>
                  <td><span className={`format-badge ${report.type.toLowerCase()}`}>{report.type}</span></td>
                  <td className="text-gray">{report.date}</td>
                  <td className="text-gray">{report.size}</td>
                  <td className="text-right">
                    <button className="download-btn">Download</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};
