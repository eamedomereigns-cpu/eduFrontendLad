const StudentForm = ({ onSubmit, onChange, disabled, formData }) => {
  return (
    <form onSubmit={onSubmit}>
      <input name="Hours_Studied" type="number" min="0" max="168" value={formData.Hours_Studied || ''} placeholder="Hours Studied" onChange={onChange} disabled={disabled} required/>
      <input name="Attendance" type="number" min="0" max="100" value={formData.Attendance || ''} placeholder="Attendance" onChange={onChange} disabled={disabled} required/>
      <input name="Sleep_Hours" type="number" min="0" max="24" value={formData.Sleep_Hours || ''} placeholder="Sleep Hours" onChange={onChange} disabled={disabled} required/>
      <input name="Previous_Scores" type="number" min="0" max="100" value={formData.Previous_Scores || ''} placeholder="Previous Scores" onChange={onChange} disabled={disabled} required/>
      <input name="Tutoring_Sessions" type="number" min="0" max="24" value={formData.Tutoring_Sessions || ''} placeholder="Tutoring Sessions" onChange={onChange} disabled={disabled} required/>
      <input name="Physical_Activity" type="number" min="0" max="30" value={formData.Physical_Activity || ''} placeholder="Physical Activity (hrs)" onChange={onChange} disabled={disabled} required/>

      <select name="Parental_Involvement" value={formData.Parental_Involvement || ''} onChange={onChange} disabled={disabled} required>
        <option value="">Parental Involvement</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <select name="Access_to_Resources" value={formData.Access_to_Resources || ''} onChange={onChange} disabled={disabled} required>
        <option value="">Access to Resources</option>
        <option value="Poor">Poor</option>
        <option value="Average">Average</option>
        <option value="Good">Good</option>
      </select>

      <select name="Extracurricular_Activities" value={formData.Extracurricular_Activities || ''} onChange={onChange} disabled={disabled} required>
        <option value="">Extracurricular Activities</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      <select name="Motivation_Level" value={formData.Motivation_Level || ''} onChange={onChange} disabled={disabled} required>
        <option value="">Motivation Level</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <select name="Internet_Access" value={formData.Internet_Access || ''} onChange={onChange} disabled={disabled} required>
        <option value="">Internet Access</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      <select name="Family_Income" value={formData.Family_Income || ''} onChange={onChange} disabled={disabled} required>
        <option value="">Family Income</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <select name="Teacher_Quality" value={formData.Teacher_Quality || ''} onChange={onChange} disabled={disabled} required>
        <option value="">Teacher Quality</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <select name="School_Type" value={formData.School_Type || ''} onChange={onChange} disabled={disabled} required>
        <option value="">School Type</option>
        <option value="Public">Public</option>
        <option value="Private">Private</option>
      </select>

      <select name="Peer_Influence" value={formData.Peer_Influence || ''} onChange={onChange} disabled={disabled} required>
        <option value="">Peer Influence</option>
        <option value="Positive">Positive</option>
        <option value="Neutral">Neutral</option>
        <option value="Negative">Negative</option>
      </select>

      <select name="Learning_Disabilities" value={formData.Learning_Disabilities || ''} onChange={onChange} disabled={disabled} required>
        <option value="">Learning Disabilities</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      <select name="Parental_Education_Level" value={formData.Parental_Education_Level || ''} onChange={onChange} disabled={disabled} required>
        <option value="">Parental Education</option>
        <option value="Primary">Primary</option>
        <option value="Secondary">Secondary</option>
        <option value="Tertiary">Tertiary</option>
      </select>

      <select name="Distance_from_Home" value={formData.Distance_from_Home || ''} onChange={onChange} disabled={disabled} required>
        <option value="">Distance from Home</option>
        <option value="Near">Near</option>
        <option value="Moderate">Moderate</option>
        <option value="Far">Far</option>
      </select>

      <select name="Gender" value={formData.Gender || ''} onChange={onChange} disabled={disabled} required>
        <option value="">Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <button type="submit" disabled={disabled}>{disabled ? 'Processing...' : 'Predict Performance'}</button>
    </form>
  );
};

export default StudentForm;
