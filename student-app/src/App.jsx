import { useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";

function App() {

    const [students] = useState([
        {
            id: "UGR/00011/01",
            name: "Melaku",
            email: "melaku@example.com",
            course: "Computer Science",
            image: "https://i.pravatar.cc/150?img=12"
        },
        {
            id: "UGR/0012/01",
            name: "Hana",
            email: "hana@example.com",
            course: "Mechanical Engineering",
            image: "https://i.pravatar.cc/150?img=47"
        },
        {
            id: "UGR/0013/01",
            name: "Dawit",
            email: "dawit@example.com",
            course: "Software Engineering",
            image: "https://i.pravatar.cc/150?img=13"
        },
        {
            id: "UGR/0014/01",
            name: "Dagim",
            email: "dagim@example.com",
            course: "Civil Engineerign",
            image: "https://i.pravatar.cc/150?img=13"
        }
    ]);

    const [search, setSearch] = useState("");

    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <Header />

            <SearchBar
                search={search}
                setSearch={setSearch}
            />

            <StudentList students={filteredStudents} />
        </div>
    );
}

export default App;