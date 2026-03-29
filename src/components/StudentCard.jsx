function StudentCard({ name, course, rollNumber, bgColor, badgeColor }) {
  return (
    <div className="card shadow-sm mb-3" style={{ backgroundColor: bgColor }}>
      <div className="card-header bg-primary text-white">
        Student ID Card
      </div>
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">
          <span className={`badge ${badgeColor}`}>{course}</span>
        </p>
        <p className="card-text text-muted">Roll #: {rollNumber}</p>
      </div>
    </div>
  );
}

export default StudentCard;