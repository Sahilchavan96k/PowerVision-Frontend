import React from 'react';
import axios from 'axios';
import { useEnergy } from '../../context/EnergyContext';

function ApplianceCard() {
 let { appliances, toggleAppliance } = useEnergy();

  let handleToggle = async (id, currentStatus) => {
    let newStatus = currentStatus === 'ON' ? 'OFF' : 'ON';
    
    toggleAppliance(id);

    try {
      // Axios to Spring Boot backend to trigger the physical relay
      let response = await axios.post(`http://localhost:8080/api/relay/${id}`, {
        status: newStatus
      });
      console.log("Relay toggled successfully", response.data);
    } catch (error) {
      console.error("Failed to toggle ESP32 relay", error);
    }
  };

  return (
    <div className="appliance-grid">
      {appliances.map((app) => {
        let statusColor = app.status === 'ON' ? 'rgb(16, 185, 129)' : 'rgb(239, 68, 68)';
        
        return (
          <div key={app.id} className="appliance-card">
            <div className="card-header">
              <h3>{app.name}</h3>
              <span style={{ color: statusColor, fontWeight: 'bold' }}>{app.status}</span>
            </div>
            
            <div className="electrical-params">
              <p>Voltage: <span className="param-value">{app.voltage} V</span></p>
              <p>Current: <span className="param-value">{app.current} A</span></p>
              <p>Power: <span className="param-value">{app.power} W</span></p>
              <p>Energy: <span className="param-value">{app.energyKwh} kWh</span></p>
            </div>
            
            <button
              className="toggle-btn"
              style={{ backgroundColor: statusColor }}
              onClick={() => handleToggle(app.id, app.status)}
            >
              Turn {app.status === 'ON' ? 'OFF' : 'ON'}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default ApplianceCard
