import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    salary: ""
  });

  // ✅ Fetch data
  useEffect(() => {
    axios
      .get(`http://localhost:5000/employee/${id}`)
      .then((res) => {
        // Backend may return either the row object or an array with the row at [0].
        // Normalize to always set an object so inputs remain controlled.
        const row = Array.isArray(res.data) ? res.data[0] : res.data;
        setEmployee(row || { name: "", email: "", phone: "", department: "", salary: "" });
      })
      .catch((err) => console.log(err));
  }, [id]);

  // ✅ Handle change
  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  // ✅ Handle update
  const handleUpdate = (e) => {
    e.preventDefault();

    axios
      .put(`http://localhost:5000/update-employee/${id}`, employee)
      .then(() => {
        alert("Updated Successfully");
        navigate("/");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Employee</h2>

      <form onSubmit={handleUpdate}>
  <input name="name" value={employee?.name || ""} onChange={handleChange} placeholder="Name" /><br /><br />
  <input name="email" value={employee?.email || ""} onChange={handleChange} placeholder="Email" /><br /><br />
  <input name="phone" value={employee?.phone || ""} onChange={handleChange} placeholder="Phone" /><br /><br />
  <input name="department" value={employee?.department || ""} onChange={handleChange} placeholder="Department" /><br /><br />
  <input name="salary" value={employee?.salary || ""} onChange={handleChange} placeholder="Salary" /><br /><br />

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default EditEmployee;



