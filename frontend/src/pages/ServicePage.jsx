import axios from 'axios';
import API from '../api/axios';
import React from 'react'

export default function ServicePage() {
    const [services, setServices] = React.useState([]);
    const [categories, setCategories] = React.useState([]);
    const [form, setForm] = React.useState({ serviceName: '', type: '', price: '' });
    const [editId, setEditId] = React.useState(null);

    const fetchServices = async () => {
        try {
            const response = await API.get('/api/services/get-services');
            setServices(response.data);
        } catch (error) {
            console.error('Error fetching services:', error);
        }
    }

    const fetchCategories = async () => {
        try {
            const response = await API.get('/api/categories');
            setCategories(response.data);
        }
        catch (error) {
            console.error('Error fetching categories:', error);
        }
    }

    useEffect(() => {
        fetchServices();
        fetchCategories();
    }, []);

  const handleSumbit = async (e) => {
    e.preventDefault();
    try {
        if (editId) {
            await API.put(`/api/services/service/${editId}`, form);
        } else {
            await API.post('/api/services/create-service', form);
        }
        setForm({ serviceName: '', type: '', price: '' });
        setEditId(null);
        fetchServices();
    } catch (error) {
        console.log(error);
    }
}

const handleEdit = (s) => {
    setForm({ serviceName: s.serviceName, type: s.type, price: s.price });
    setEditId(s._id);
}

const handleDelete = async (id) => {
    try {
        await API.delete(`/api/services/service/${id}`);
        fetchServices();
    }
    catch (error) {
        console.error('Error deleting service:', error);
    }
}

    return (
        <div>
            <h2>
                Manage Services
            </h2>
            <form onSubmit={handleSumbit}>
                <input type="text"
                    value={form.serviceName}
                    onChange={(e) => setForm({ ...form, serviceName: e.target.value })}
                />
                <input type="text"
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                />
                <input type="text"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
                <button>{editId ? update : add }</button>
            </form>


            <table>
                <thead>
                    <tr>
                        <th>Service Name</th>
                        <th>Type</th>
                        <th>Price</th>
                    </tr>
                </thead>

                <tbody>
                    {services.map((s) => (
                        <tr key={s._id}>
                            <td>{s.serviceName}</td>
                            <td>{s.type}</td>
                            <td>{s.Price}</td>
                            <td>
                                <button onClick={() => handleEdit(s)}>Edit</button>
                                <button onClick={()=> handleDelete(s._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
