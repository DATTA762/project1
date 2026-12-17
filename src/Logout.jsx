import { Button } from 'bootstrap'
import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Logout() {
    const navigate=useNavigate()
    const handleLogout=()=>{
        navigate('/Login')
    }
    
  return (
    <div>Logout
        <Button variant="secondary" size="sm"  onClick={handleLogout} >
          Small button
        </Button>
    </div>
  )
}
