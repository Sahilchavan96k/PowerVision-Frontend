import React, { useEffect, useState } from 'react';
import axios from 'axios';

function BillSummary() {
 let [prediction, setPrediction] = useState({ currentBill: 0, predictedBill: 0 });

  useEffect(() => {
    let fetchPrediction = async () => {
      try {
        let response = await axios.get('http://localhost:8080/api/predict-bill');
        setPrediction(response.data);
      } catch (error) {
        console.error("Error fetching AI prediction", error);
        
        setPrediction({ currentBill: 450, predictedBill: 1250 });
      }
    };
    
    fetchPrediction();
  }, []);

  return (
    <div className="bill-summary-card">
      <h2>Bill Forecast</h2>
      <div className="bill-details">
        <div className="bill-item">
          <span>Current Usage Cost:</span>
          <span className="amount">₹ {prediction.currentBill}</span>
        </div>
        <div className="bill-item highlight">
          <span>AI Predicted Monthly Bill:</span>
          <span className="amount">₹ {prediction.predictedBill}</span>
        </div>
      </div>
      <p className="ml-note">Powered by Java Smile ML Engine</p>
    </div>
  );
}

export default BillSummary
