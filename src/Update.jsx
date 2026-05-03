import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'

function Update() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
 
    const currentPage = searchParams.get('page') || 1

    const [values, setValues] = useState({
        name: '',
        phone: ''
    })

    const [loading, setLoading] = useState(true)

    // 📥 GET single user
    useEffect(() => {
        axios.get(`http://localhost:3000/users/${id}`)
            .then(res => {
                setValues({
                    name: res.data?.name || '',
                    phone: res.data?.phone || ''
                })
            })
            .catch(() => toast.error("Load failed ❌"))
            .finally(() => setLoading(false))
    }, [id])

    // ✍️ handle input
    const handleChange = (e) => {
        setValues(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    // 🚀 submit update
    const handleSubmit = (e) => {
        e.preventDefault()

        axios.patch(`http://localhost:3000/users/${id}`, values)
            .then(() => {
                toast.success("Updated successfully ✏️")

                // ⭐ KEEP SAME PAGE
                navigate(`/?page=${currentPage}`)
            })
            .catch(() => toast.error("Update failed ❌"))
    }

    // ⏳ loading UI
    if (loading) {
        return <p className="text-center mt-5">Loading user...</p>
    }

    return (
        <div className="container mt-5">

            <h2 className="text-center mb-4">Update User</h2>

            <form onSubmit={handleSubmit} className="w-50 mx-auto">

                <input
                    className="form-control mb-3"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Enter name"
                />

                <input
                    className="form-control mb-3"
                    name="phone"
                    value={values.phone}
                    onChange={handleChange}
                    placeholder="Enter phone"
                />

                <button className="btn btn-primary w-100">
                    Update
                </button>

            </form>
        </div>
    )
}

export default Update