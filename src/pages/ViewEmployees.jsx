import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ViewEmployees() {
  const [employees, setEmployees] = useState([]);
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  // ✅ Fetch all employees
  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/employees");
      setEmployees(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

 const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete?")) return;

  // Optimistic UI: remove locally first, but keep a snapshot to revert on error
  const prev = employees;
  setEmployees((list) => list.filter((e) => e.id !== id));
  setDeletingId(id);

  try {
    const res = await axios.delete(`http://localhost:5000/delete-employee/${id}`);
    console.log(res.data);

    // Ensure server state is in sync
    await fetchEmployees();
  } catch (err) {
    // Revert optimistic update
    setEmployees(prev);
    console.log("Delete Error:", err);
    alert("Failed to delete employee. See console for details.");
  } finally {
    setDeletingId(null);
  }
};

  // ✅ EDIT
  const handleEdit = (emp) => {
    console.log("Editing:", emp); // debug
    navigate(`/edit/${emp.id}`);
  };

  return (
    <div>
      <h2>Employee List</h2>

      <button onClick={() => navigate("/add")}>Add Employee</button>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.length > 0 ? (
            employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.phone}</td>
                <td>{emp.department}</td>
                <td>{emp.salary}</td>

                {/* ✅ ACTION BUTTONS */}
                <td>
                  <button onClick={() => handleEdit(emp)} disabled={deletingId === emp.id}>Edit</button>
                  <button onClick={() => handleDelete(emp.id)} disabled={deletingId === emp.id}>
                    {deletingId === emp.id ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No Data Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ViewEmployees;