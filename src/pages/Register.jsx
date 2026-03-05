import { useState } from 'react'
import { Box, TextField, Button, Typography, Alert } from '@mui/material'
import axios from 'axios'

export default function Register() {
  const [form, setForm] = useState({
    username: '',
    useremail: '',
    userphone: '',
    userpassword: ''
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validateForm = () => {
    if (!form.username || !form.useremail || !form.userphone || !form.userpassword) {
      return 'All fields are required'
    }

    if (!/\S+@\S+\.\S+/.test(form.useremail)) {
      return 'Invalid email format'
    }

    if (form.userpassword.length < 6) {
      return 'Password must be at least 6 characters'
    }

    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }

    try {
      setLoading(true)

      const res = await axios.post(
        'http://localhost:1000/auth/register',
        form
      )

      setSuccess('User registered successfully!')
      console.log(res.data)

      // Clear form
      setForm({
        username: '',
        useremail: '',
        userphone: '',
        userpassword: ''
      })

    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5'
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          width: 350,
          p: 4,
          backgroundColor: 'white',
          borderRadius: 2,
          boxShadow: 3
        }}
      >
        <Typography variant="h5" textAlign="center">
          Register
        </Typography>

        {error && <Alert severity="error">{error}</Alert>}
        {success && <Alert severity="success">{success}</Alert>}

        <TextField
          label="Name"
          name="username"
          value={form.username}
          onChange={handleChange}
          fullWidth
        />

        <TextField
          label="Email"
          name="useremail"
          value={form.useremail}
          onChange={handleChange}
          fullWidth
        />

        <TextField
          label="Phone Number"
          name="userphone"
          value={form.userphone}
          onChange={handleChange}
          fullWidth
        />

        <TextField
          label="Password"
          type="password"
          name="userpassword"
          value={form.userpassword}
          onChange={handleChange}
          fullWidth
        />

        <Button
          variant="contained"
          type="submit"
          disabled={loading}
          fullWidth
        >
          {loading ? 'Registering...' : 'Add User'}
        </Button>
      </Box>
    </Box>
  )
}