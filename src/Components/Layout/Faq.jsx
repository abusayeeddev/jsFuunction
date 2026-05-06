import React from 'react'

const Faq = () => {

    const [open, setOpen] = useState(null);
  return (
    <div className="">
          <div className="">
            <div className="flex justify-between">
              <h3>Question 1</h3>
              <span onClick={() => setOpen(open===1 ? null : 1)} className="cursor-pointer">
                {open === 1 ? '-' : '+'}
              </span>
            </div>
           <div className="mt-2">
             {open === 1 && <p>Answer 1</p>}
           </div>
          </div>

          <div className="">
            <div className="flex justify-between">
              <h3>Question 2</h3>
              <span onClick={() => setOpen(open === 2 ? null : 2)} className="cursor-pointer">
                {open ===2 ? '-' : '+'}
              </span>
            </div>
           <div className="mt-2">
             {open===2 && <p>Answer 2</p>}
           </div>
          </div>
        </div>
  )
}

export default Faq
