import { useEffect, useState } from "react";

const App = () => {
    const [data, setData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);

    const usersPerPage = 10;

    async function fetchUserData() {
        try {
            const response = await fetch(
                "https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json"
            );
            const data = await response.json();
            setData(data);
        } catch (error) {
            alert("Failed to fetch data");
            console.error(error);
        }
    }

    useEffect(() => {
        fetchUserData();
    }, []);

    const lastUserIndex = currentPage * usersPerPage;
    const firstUserIndex = lastUserIndex - usersPerPage;

    const currentUsers = data.slice(firstUserIndex, lastUserIndex);

    const totalPages = Math.ceil(data.length / usersPerPage);

    return (
        <div className="flex flex-col items-center justify-center">
            <h1>Employee Data Table</h1>

            {/* Page indicator for Cypress test */}
            <div className="mt-2 text-lg font-semibold">
                Page: <span>{currentPage}</span>
            </div>

            <table className="w-[90vw] text-left mt-4">
                <thead>
                    <tr className="bg-green-700 text-white">
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                    </tr>
                </thead>

                <tbody>
                    {currentUsers.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Pagination */}
            <div className="flex gap-3 mt-4">
                {/* Previous */}
                <button
                    onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={currentPage === 1}
                    className="px-4 py-2 border rounded text-white bg-green-700 disabled:opacity-50"
                >
                    Previous
                </button>

                {/* Page numbers */}
                {[...Array(totalPages)].map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentPage(index + 1)}
                        className={`px-3 py-1 border rounded ${
                            currentPage === index + 1
                                ? "bg-green-700 text-white"
                                : ""
                        }`}
                    >
                        {index + 1}
                    </button>
                ))}

                {/* Next */}
                <button
                    onClick={() =>
                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 border rounded text-white bg-green-700 disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default App;
