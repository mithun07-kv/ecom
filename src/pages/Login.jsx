import React, { useState } from 'react'
import { Box, TextField, Button } from '@mui/material'
import axios from 'axios'

export default function Login() {
    const [form, setForm] = useState({
        useremail: '',
        userpassword: ''
    })

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async () => {
    try {
        const res = await axios.post( 'http://localhost:1000/auth/login',form);

        console.log(res.data);
       if (res.data.success) {
        alert("Login successful")
        localStorage.setItem("mytoken", res.data.token)
       }else{
        alert("Login failed")
       }

    } catch (error) {
        if (error.response && error.response.data.message) {
            alert(error.response.data.message)
        } else {
            alert("Server Error")
        }
    }
}


    return (
        <div>
            <Box sx={{ display: 'flex', justifyContent: 'space-around', m: 4 }}>
                <center>
                    <h1>Login</h1>
                    <br />

                    <TextField
                        label="Email"
                        variant="outlined"
                        name="useremail"
                        value={form.useremail}
                        onChange={handleChange}
                    />
                    <br />

                    <TextField
                        label="Password"
                        variant="outlined"
                        type="password"
                        name="userpassword"
                        value={form.userpassword}
                        onChange={handleChange}
                    />
                    <br />

                    <Button variant="contained" onClick={handleSubmit}>
                        Login
                    </Button>
                </center>
            </Box>
        </div>
    )
}
