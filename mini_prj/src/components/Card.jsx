import React from 'react'
import {Bookmark} from 'lucide-react'


const Card = (props) => {
  return (
      <div className='card'>

        <div className="top">
          <img src={props.image}></img>
          <button>Save <Bookmark size={12}/></button>
        </div>

          <div className="center">
             <h3>{props.company} <span> {props.date}</span></h3>
             <h2>{props.role}</h2>
             <div className='tag'>
                <h4>{props.t1}</h4>
                <h4>{props.t2}</h4>
             </div>
         </div>

      <div className="bottom">
           <div>
             <h2>{props.pay}</h2>
             <p>{props.loc}</p>
           </div>

           <button>Apply Now</button>
          
      </div>
          
      </div>
  )
}

export default Card
