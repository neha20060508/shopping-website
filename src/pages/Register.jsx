import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");

  const registerUser = (e) => {
    e.preventDefault();
    alert("Registered Successfully");
  };

  return (
    <div>
      <h1>Register</h1>

      <form onSubmit={registerUser}>
        <input
          type="text"
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <input type="email" placeholder="Email" />

        <br /><br />

        <input type="password" placeholder="Password" />

        <br /><br />

        <button>Register</button>
      </form>
    </div>
  );
}

export default Register;