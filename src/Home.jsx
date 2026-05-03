import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'

function Home() {
    const [data, setData] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)

    const [searchParams, setSearchParams] = useSearchParams()

    const currentPage = parseInt(searchParams.get('page')) || 1
    const recordsPerPage = 5

    useEffect(() => {
        axios.get('http://localhost:3000/users')
            .then(res => setData(res.data))
            .catch(() => toast.error("Failed to load users ❌"))
            .finally(() => setLoading(false))
    }, [])

    // ❌ DELETE (safe pagination fix)
    const handleDelete = (id) => {
        if (!window.confirm("Are you sure?")) return

        axios.delete(`http://localhost:3000/users/${id}`)
            .then(() => {
                setData(prev => {
                    const updated = prev.filter(u => u.id !== id)

                    const newTotalPages = Math.max(
                        1,
                        Math.ceil(updated.length / recordsPerPage)
                    )

                    // 🔥 keep page valid
                    if (currentPage > newTotalPages) {
                        setSearchParams({ page: newTotalPages })
                    }

                    return updated
                })

                toast.success("Deleted 🗑️")
            })
            .catch(() => toast.error("Delete failed ❌"))
    }

    // 🔍 SEARCH
    const filteredData = data.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.phone.toLowerCase().includes(search.toLowerCase())
    )

    // 📄 PAGINATION
    const totalPages = Math.max(1, Math.ceil(filteredData.length / recordsPerPage))

    const lastIndex = currentPage * recordsPerPage
    const firstIndex = lastIndex - recordsPerPage
    const currentRecords = filteredData.slice(firstIndex, lastIndex)

    if (loading) return <p className="text-center mt-5">Loading...</p>

    return (
        <div className="container mt-5">

            <h1 className="text-danger text-center mb-4">List of Users</h1>

            {/* SEARCH */}
            <div className="d-flex justify-content-between mb-3">

                <input
                    className="form-control w-50"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value)
                        setSearchParams({ page: 1 })
                    }}
                />

                <Link to="/create" className="btn btn-success ms-3">
                    Add User
                </Link>
            </div>

            {/* TABLE */}
            <table className="table table-bordered text-center">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {currentRecords.map((user, index) => (
                        <tr key={user.id}>
                            <td>{firstIndex + index + 1}</td>
                            <td>{user.name}</td>
                            <td>{user.phone}</td>
                            <td>
                                <Link to={`/read/${user.id}`} className="btn btn-info btn-sm me-2">
                                    View
                                </Link>

                                <Link
                                    to={`/update/${user.id}?page=${currentPage}`}
                                    className="btn btn-primary btn-sm me-2" >
                                    Edit
                                </Link>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => handleDelete(user.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* PAGINATION */}
            <ul className="pagination justify-content-center">

                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <button
                        className="page-link"
                        onClick={() =>
                            setSearchParams({ page: Math.max(1, currentPage - 1) })
                        }
                    >
                        Prev
                    </button>
                </li>

                {[...Array(totalPages)].map((_, i) => (
                    <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                        <button
                            className="page-link"
                            onClick={() => setSearchParams({ page: i + 1 })}
                        >
                            {i + 1}
                        </button>
                    </li>
                ))}

                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <button
                        className="page-link"
                        onClick={() =>
                            setSearchParams({ page: Math.min(totalPages, currentPage + 1) })
                        }
                    >
                        Next
                    </button>
                </li>

            </ul>

        </div>
    )
}

export default Home