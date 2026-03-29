import StudentCard from './components/StudentCard';

function App() {
  return (
    <div className="container mt-4">
      <h2 className="mb-4" style={{
        border:"2px solid #198754",
        padding:"10px",
        borderRadius:"5px",
        backgroundColor:"#198754",
      }}>Student ID Cards</h2>

      <StudentCard
        name="Ali Hassan"
        course="React"
        rollNumber="CS-001"
        bgColor="#e0e7ff"
        badgeColor="bg-primary"
      />

      <StudentCard
        name="Sara Khan"
        course="jQuery"
        rollNumber="CS-002"
        bgColor="#fce7f3"
        badgeColor="bg-danger"
      />

      <StudentCard
        name="Umar Sheikh"
        course="Node.js"
        rollNumber="CS-003"
        bgColor="#d1fae5"
        badgeColor="bg-success"
      />

    </div>
  );
}

export default App;