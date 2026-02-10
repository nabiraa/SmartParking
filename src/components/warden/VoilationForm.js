import React, { useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { performOCR } from '../../lib/ocrEngine';
import { Camera, ShieldAlert } from 'lucide-react';

const ViolationForm = () => {
  const [loading, setLoading] = useState(false);
  const [plate, setPlate] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    // 1. Run the AI OCR
    const detectedPlate = await performOCR(file);
    setPlate(detectedPlate);
    setLoading(false);
  };

  const handleSubmitViolation = async () => {
    // 2. Save to Supabase
    const { error } = await supabase
      .from('violations') // Make sure you create this table in Supabase!
      .insert([{ plate_number: plate, status: 'pending', created_at: new Date() }]);

    if (error) alert("Error saving violation");
    else alert("Violation recorded successfully!");
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3><ShieldAlert size={20} /> Issue E-Challan</h3>
      
      <label>Upload License Plate Photo:</label>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      
      {loading && <p>AI is reading plate... Please wait.</p>}
      
      <div style={{ marginTop: '20px' }}>
        <label>Detected Plate:</label>
        <input 
          type="text" 
          value={plate} 
          onChange={(e) => setPlate(e.target.value)} 
          style={{ display: 'block', width: '100%', padding: '8px', margin: '10px 0' }}
        />
      </div>

      <button onClick={handleSubmitViolation} style={{ background: 'red', color: 'white', padding: '10px 20px', cursor: 'pointer' }}>
        Submit Violation
      </button>
    </div>
  );
};

export default ViolationForm;