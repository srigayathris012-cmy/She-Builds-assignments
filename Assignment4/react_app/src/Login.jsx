import {useState} from 'react';
function Login(){

    const[username,setUsername]= useState("");
    const[password,setPassword]= useState("");

    const checkLogin = () => {
        if (username === "sri" && password === "1234"){
            alert("Login Successful!!");
        } else {
            alert("invalid username or password");
        }
    };
    return(
        <div>
            <h2> Login Page</h2>
            <input type="text" placeholder="enter username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            />
            <br></br>
            <input type="password" placeholder="enter password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            />
            <br></br>
            <button onClick={checkLogin}>Login</button>
        </div>
    )
}
export default Login;