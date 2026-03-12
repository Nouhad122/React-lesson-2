import './About.scss'
import { useNavigate } from 'react-router-dom'
const About = () => {
  const navigate = useNavigate();
  return (
    <div className='page about-page'>
      <h1 className='page-title'>About</h1>
      <div className='about-card'>
        <p>Demo site to show React linking with React Router.</p>
        <button onClick={() => navigate(-1)} className='btn btn-primary'>Back to students</button>
      </div>
    </div>
  )
}

export default About
