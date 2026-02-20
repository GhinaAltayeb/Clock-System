import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import ClockPage from './pages/ClockPage'

function App() {
  return (
    <>
      <BrowserRouter basename='Clock-System'>
        <Routes>
          <Route index path='/' element={<ClockPage/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
