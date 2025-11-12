import { useState } from 'react'
import PersonalInfo from './components/PersonalInfo'
import EducationInfo from './components/EducationInfo'
import ExperienceInfo from './components/ExperienceInfo'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <form>
      <PersonalInfo />
      <EducationInfo />
      <ExperienceInfo />
    </form>
  )
}

export default App
