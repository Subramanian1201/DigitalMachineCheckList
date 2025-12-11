import { useState } from 'react'
import './App.css'

function App() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleClick = async () => {
        try {
            const response = await fetch('/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            if (!response.ok) {
                throw new Error('Login failed');
            }

            const data = await response.json();
            console.log("Token received:", data.token);

            // Store token
            localStorage.setItem("td_token", data.token);

            alert("Login successful!");

        } catch (error) {
            console.error(error);
            alert("Error while logging in");
        }
    };

    return (
        <>
            <h1>TDConnex Login</h1>

            <div className="login-container">
                <div className="form-group">
                    <label>Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter username"
                    />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                    />
                </div>

                <button onClick={handleClick} className="login-btn">
                    Login
                </button>
            </div>
        </>
    )
}

export default App;
