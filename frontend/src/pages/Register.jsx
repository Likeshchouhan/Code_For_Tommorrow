import React from 'react'
import API from '../api/axios';

function Register() {
    const [form, setForm] = React.useState({ name: '', email: '', password: '' });

    const handleSumbit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/api/users/register', form);
            setForm(res.data);
            console.log(res.data);
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div>
            <h2>Register</h2>
            <form onSubmit={handleSumbit}>
                <input type="text"
                    placeholder='Name'
                    onChange={() => setForm({ ...form, name: e.target.value })}
                />
                <input type="email"
                    placeholder='Email'
                    onChange={() => setForm({ ...form, email: e.target.value })}
                />
                <input type="password"
                    placeholder='password'
                    onChange={() => setForm({ ...form, password: e.target.value })}
                />
                <div>
                    <button>SignUP</button>
                </div>
            </form>

        </div>
    )
}

export default Register