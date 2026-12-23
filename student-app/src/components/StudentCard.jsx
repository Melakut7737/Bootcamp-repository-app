function StudentCard({ student }) {
    return (
        <div className="student-card">
            <img src={student.image} alt={student.name} />

            <h2>{student.name}</h2>

            <p>Email: {student.email}</p>
            <p>Course: {student.course}</p>
            <p>Student ID: {student.id}</p>
        </div>
    );
}

export default StudentCard;