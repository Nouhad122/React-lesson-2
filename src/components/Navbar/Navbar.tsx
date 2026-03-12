import { NavLink } from 'react-router-dom'
import logo from '../../assets/react.svg'
import './Navbar.scss'
import { useContext } from 'react'
import StudentFormModalContext from '../../contexts/StudentFormModalContext'

const Navbar = () => {
  const studentFormModalContext = useContext(StudentFormModalContext)
  return (
    <nav className="nav">
        <div className="nav-logo-container">
            <img src={logo} alt="logo" className="nav-logo" />
            <span className="nav-brand">React Students</span>
        </div>

        <div className='nav-links'>
            <NavLink to="/" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
            <NavLink to="/about" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink>
            <button className="nav-button" onClick={studentFormModalContext.openAddModal}>Add Student</button>
        </div>
    </nav>
  )
}

export default Navbar