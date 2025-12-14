import React, { useState } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';
import '../assets/Css/login.css';  // we will add this file next

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [err, setErr] = useState('');
    const nav = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/auth/login', { username, password });
            localStorage.setItem('td_token', res.data.token);
            nav('/list');
        } catch (err) {
            console.error(err);
            setErr('Invalid username or password');
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-box">
                <h2 className="login-title">TDConnex Digital Checklist</h2>

                <form onSubmit={submit}>
                    <div className="input-group">
                        <label>Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            placeholder="Enter username"
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="Enter password"
                        />
                    </div>

                    {err && <div className="error-text">{err}</div>}

                    <button type="submit" className="login-btn">Login</button>
                </form>
            </div>
        </div>
    );
}
