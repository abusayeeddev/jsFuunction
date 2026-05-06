import React from 'react'
import TimeseTUp from './Components/Layout/TimeseTUp'
import CountUp from './Components/Layout/CountUp'

function App() {
  return (
    <div className='text-red-600 w-330 mx-auto mt-20 text-center'>
      <TimeseTUp/>
      <div className="pt-800px">
        <div className="" >
          <CountUp  end={100} speed={10}/>
        </div>
      </div>
    </div>
  )
}

export default App
