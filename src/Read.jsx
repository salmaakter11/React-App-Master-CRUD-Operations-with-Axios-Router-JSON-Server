import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, Link } from 'react-router-dom'

function Read() {
    const { id } = useParams()
    const [user, setUser] = useState(null)

    useEffect(() => {
        axios.get(`http://localhost:3000/users/${id}`)
            .then(res => setUser(res.data))
            .catch(err => console.log(err))
    }, [id])

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">User Details</h2>

            {!user ? (
                <p className="text-center">Loading...</p>
            ) : (
                <div className="card w-50 mx-auto shadow p-4">
                    <h4><strong>ID:</strong> {user.id}</h4>
                    <h4><strong>Name:</strong> {user.name}</h4>
                    <h4><strong>Phone:</strong> {user.phone}</h4>

                    <div className="mt-4 d-flex justify-content-between">
                        <Link to="/" className="btn btn-secondary">Back</Link>
                        <Link to={`/update/${user.id}`} className="btn btn-primary">
                            Edit
                        </Link>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Read