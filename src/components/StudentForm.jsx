const StudentForm = ({ onSubmit, onChange }) => {
  return (
    <form onSubmit={onSubmit}>
      <input name="Hours_Studied" type="number" placeholder="Hours Studied" onChange={onChange} />
      <input name="Attendance" type="number" placeholder="Attendance" onChange={onChange} />
      <input name="Sleep_Hours" type="number" placeholder="Sleep Hours" onChange={onChange} />
      <input name="Previous_Scores" type="number" placeholder="Previous Scores" onChange={onChange} />
      <input name="Tutoring_Sessions" type="number" placeholder="Tutoring Sessions" onChange={onChange} />
      <input name="Physical_Activity" type="number" placeholder="Physical Activity (hrs)" onChange={onChange} />

      <select name="Parental_Involvement" onChange={onChange}>
        <option value="">Parental Involvement</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <select name="Access_to_Resources" onChange={onChange}>
        <option value="">Access to Resources</option>
        <option value="Poor">Poor</option>
        <option value="Average">Average</option>
        <option value="Good">Good</option>
      </select>

      <select name="Extracurricular_Activities" onChange={onChange}>
        <option value="">Extracurricular Activities</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      <select name="Motivation_Level" onChange={onChange}>
        <option value="">Motivation Level</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <select name="Internet_Access" onChange={onChange}>
        <option value="">Internet Access</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      <select name="Family_Income" onChange={onChange}>
        <option value="">Family Income</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <select name="Teacher_Quality" onChange={onChange}>
        <option value="">Teacher Quality</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <select name="School_Type" onChange={onChange}>
        <option value="">School Type</option>
        <option value="Public">Public</option>
        <option value="Private">Private</option>
      </select>

      <select name="Peer_Influence" onChange={onChange}>
        <option value="">Peer Influence</option>
        <option value="Positive">Positive</option>
        <option value="Neutral">Neutral</option>
        <option value="Negative">Negative</option>
      </select>

      <select name="Learning_Disabilities" onChange={onChange}>
        <option value="">Learning Disabilities</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      <select name="Parental_Education_Level" onChange={onChange}>
        <option value="">Parental Education</option>
        <option value="Primary">Primary</option>
        <option value="Secondary">Secondary</option>
        <option value="Tertiary">Tertiary</option>
      </select>

      <select name="Distance_from_Home" onChange={onChange}>
        <option value="">Distance from Home</option>
        <option value="Near">Near</option>
        <option value="Moderate">Moderate</option>
        <option value="Far">Far</option>
      </select>

      <select name="Gender" onChange={onChange}>
        <option value="">Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <button type="submit">Predict</button>
    </form>
  );
};

export default StudentForm;
