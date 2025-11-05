import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function CategoryPage() {
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState({ name: '' });
    const [editId, setEditId] = useState(null);

    const fetchCategories = async () => {
        try {
            const response = await API.get('/api/categories');
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleEdit = (c) => {
        setForm({ name: c.name });
        setEditId(c._id);
    }
    const handleDelete = async (id) => {
        try {
            await API.delete(`/api/categories/category/${id}`);
            fetchCategories();
        }
        catch (error) {
            console.error('Error deleting category:', error);
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editId) {
                await API.put(`/api/categories/category/${editId}`, form);
            } else {
                await API.post('/api/categories/create-category', form);
            }
            setForm({ name: '' });
            setEditId(null);
            fetchCategories();
        } catch (error) {
            console.log(error);
        }

    }

    return (
        <div>
            <h2>Manage Categories</h2>
            <Form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder=''
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                />
                <button>{editId ? update : add}</button>

            </Form>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                    </tr>
                </thead>

                <thead>
                    <tbody>
                        {categories.map((c) => (
                            <tr key={c._id}>
                                <td>{c.name}</td>

                                <td>
                                    <button onClick={(e) => handleEdit(category)}>edit</button>
                                    <button onClick={(e) => handleDelete(c._id)}>delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </thead>
            </table>
        </div>
    )
}
