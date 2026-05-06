import React, { useEffect, useState } from 'react'

const TimeseTUp = () => {

    const [time, setTime] = useState( new Date());

    useEffect(() => {
        const interval = setInterval(()=>{
            setTime( new Date());
        }, 1000);
        
        
        return () => clearInterval(interval)
    },[])

  return (
    <div>
        <h3 className='text-red-600 text-4xl'><span >{time.toLocaleTimeString()}</span></h3>
    </div>
  )
}

export default TimeseTUp
