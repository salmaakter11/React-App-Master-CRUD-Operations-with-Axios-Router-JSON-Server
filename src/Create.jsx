import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function Create() {
    const [values, setValues] = useState({
        name: '',
        phone: '',
        email: '',
        website: ''
    })

    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    // handle input change
    const handleChange = (e) => {
        setValues(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    // handle submit
    const handleSubmit = (e) => {
        e.preventDefault()

        if (!values.name || !values.phone) {
            toast.error("All fields are required ❌")
            return
        }

        setLoading(true)

        axios.post('http://localhost:3000/users', values)
            .then(() => {
                toast.success("User created successfully ")
               navigate(`/?page=${currentPage}`)
            })
            .catch((err) => {
                console.log(err)
                toast.error("Failed to create user ")
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Add New User</h2>

            <form onSubmit={handleSubmit} className="w-50 mx-auto border p-4 shadow rounded">

                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input 
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Enter name"
                        value={values.name}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Phone</label>
                    <input 
                        type="text"
                        name="phone"
                        className="form-control"
                        placeholder="Enter phone"
                        value={values.phone}
                        onChange={handleChange}
                    />
                </div>

                <button 
                    type="submit" 
                    className="btn btn-success w-100"
                    disabled={loading}
                >
                    {loading ? "Submitting..." : "Submit"}
                </button>
            </form>
        </div>
    )
}

export default Create