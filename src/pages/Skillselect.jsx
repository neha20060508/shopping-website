import { useNavigate } from "react-router-dom";

function SkillSelect() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Select Skill</h1>

      <select>
        <option>Python</option>
        <option>Java</option>
        <option>React</option>
        <option>NodeJS</option>
      </select>

      <br /><br />

      <button onClick={() => navigate("/interview")}>
        Start Interview
      </button>
    </div>
  );
}

export default SkillSelect;