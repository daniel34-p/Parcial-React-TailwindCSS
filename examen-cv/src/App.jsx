import { useState } from "react";
import ProfileJose from './components/profile.jsx'
import ExperienciesListas from './components/ExperienceList.jsx'
import Estudios from './components/EducationList.jsx'

function App() {
  const [hidden, setHidden] = useState(false);
  const [selected, setSelected] = useState(null);

  return (
    <>
      <ProfileJose />
      <ExperienciesListas selected={selected} setSelected={setSelected} />
      <Estudios hidden={hidden} setHidden={setHidden} />
    </>
  )
}

export default App
