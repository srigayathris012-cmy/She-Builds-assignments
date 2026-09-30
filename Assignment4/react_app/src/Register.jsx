import {useState} from 'react';
function Register(){
    return(
        <div>
            <h2> Register Page</h2>
            <input type="text" placeholder="enter username" />
            
            <br></br>
            <input type="password" placeholder="enter password" />  

            <br></br>
            <button>Register</button>
        
        </div>
    )
}
export default Register;