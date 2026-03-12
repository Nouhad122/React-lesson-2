import './App.scss'
import Navbar from './components/Navbar/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import StudentsList from './pages/StudentsList/StudentsList'
import StudentDetail from './pages/StudentDetail/StudentDetail'
import AddStudent from './components/StudentForm/StudentForm'
import { useContext } from 'react'
import StudentFormModalContext from './contexts/StudentFormModalContext'
import About from './pages/About/About'

function App() {
  const studentFormModalContext = useContext(StudentFormModalContext)
  return (
    <BrowserRouter>
      <Navbar />
      <main className='main'>
        <Routes>
          <Route path="/" element={<StudentsList />} />
          <Route path='/student/:id' element={<StudentDetail />} />
          <Route path='/about' element={<About />} />
        </Routes>
      </main>
      {studentFormModalContext.mode != null && <AddStudent />}
    </BrowserRouter>
  )
}

export default App
