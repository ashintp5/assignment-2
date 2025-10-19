import React, { useState, useEffect } from 'react';
import './EmployeeDashboard.css';

const EmployeeDashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [view, setView] = useState('table');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) throw new Error('Failed to fetch employees');
      const data = await response.json();
      setEmployees(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading employees...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Employee Dashboard</h1>
        <div className="view-toggle">
          <button className={`toggle-btn ${view === 'table' ? 'active' : ''}`} onClick={() => setView('table')}>
            Table View
          </button>
          <button className={`toggle-btn ${view === 'card' ? 'active' : ''}`} onClick={() => setView('card')}>
            Card View
          </button>
          <button className={`toggle-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}>
            List View
          </button>
        </div>
      </div>

      {view === 'table' && (
        <div className="table-container">
          <table className="employee-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(employee => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {view === 'card' && (
        <div className="card-container">
          {employees.map(employee => (
            <div key={employee.id} className="employee-card">
              <div className="card-header">
                <h3>{employee.name}</h3>
                <span className="employee-id">#{employee.id}</span>
              </div>
              <div className="card-body">
                <p><strong>Email:</strong> {employee.email}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {view === 'list' && (
        <div className="list-container">
          {employees.map(employee => (
            <div key={employee.id} className="employee-list-item">
              <div className="list-item-content">
                <span className="list-id">{employee.id}</span>
                <span className="list-name">{employee.name}</span>
                <span className="list-email">{employee.email}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeeDashboard;