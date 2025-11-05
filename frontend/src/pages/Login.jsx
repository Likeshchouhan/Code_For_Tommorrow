import React from 'react'
import API from '../api/axios';

function Login() {
    const [form, setForm] = React.useState({ email: '', password: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/api/users/login', form);
            setForm(res.data);
            console.log(res.data);

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input type="text"
                    placeholder='email'
                    onChange={() => setForm({ ...form, email: e.target.value })}
                />
                <input type="password"
                    placeholder="password"
                    onChange={() => setForm({ ...form, password: e.target.value })}
                />

                <button>SignIn</button>
            </form>
        </div>
    )
}

export default Login