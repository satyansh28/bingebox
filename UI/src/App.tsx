import { useState } from 'react'
import { Route, Routes,Navigate } from 'react-router';


import './App.css'
import Loginpage from './components/Loginpage';
import Homepage from './components/Homepage';
import Roompage from './components/Roompage';
import userContext from './context'
import { type userDataType }  from './context';

function App() {
  const [user, setUser] = useState<userDataType>({"loggedIn":false})

  return (
    <userContext.Provider value={user}>
        <Routes>
          <Route path="/login" element={<Loginpage user={user} setUser={setUser}/>}/>
          <Route path="/secure" element={<h1>Yayy!</h1>}/>
          <Route path="/home" element={<Homepage />}/>
          <Route path="/room/:roomId" element={<Roompage />}/>
          <Route path="*" element={<Navigate to="/login" replace />}/>
        </Routes>
      {/* <ReactPlayer playing={true} muted={false} controls={true} src='http://72.61.229.145:9001/api/v1/download-shared-object/aHR0cDovLzEyNy4wLjAuMTo5MDAwL2JpbmdlYm94L0lkZW50aXR5LjIwMDMuMTA4MHAuQnJSaXAueDI2NC5CT0tVVE9YLllJRlkubXA0P1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9UVlWVVU2N1MyRjA1REFKQ0JOME8lMkYyMDI1MTEyOSUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNTExMjlUMjAzNjAxWiZYLUFtei1FeHBpcmVzPTE0NDAwJlgtQW16LVNlY3VyaXR5LVRva2VuPWV5SmhiR2NpT2lKSVV6VXhNaUlzSW5SNWNDSTZJa3BYVkNKOS5leUpoWTJObGMzTkxaWGtpT2lKUldWWlZWVFkzVXpKR01EVkVRVXBEUWs0d1R5SXNJbVY0Y0NJNk1UYzJORFEyT0RBNU5pd2ljR0Z5Wlc1MElqb2liV2x1YVc5aFpHMXBiaUo5LmllbWZTSGlrWlpQZG1XamY3NzdOaXNDYXdNOWwyQU5pX1JweUNOLU9KUHQ2M2s4NVNUNjJTN1J1MGRsN2hXek83aUZEQ083bDVHRFh5aVR3TEhQSXVRJlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCZ2ZXJzaW9uSWQ9bnVsbCZYLUFtei1TaWduYXR1cmU9ODVmOWViYzJmMjQxOThlZDVjMjg2YmI0MzBmOTNmMjlmMjhiNDQwMzQ0NTg3N2U5ZjBjN2U5Y2NjYTkyZDQzOQ' /> */}
    </userContext.Provider>
  )
}

export default App
