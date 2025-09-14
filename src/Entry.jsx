

import './App.css'

function Entery(props){
    return(
    <>
    <article className='journal-entry'>
    <div className='main-image-container' >
        <img  className='main-image' src={props.img}/>
        </div>
        <div className='info-container'>
        <span className='country-name'>{props.name}</span>
        <h2 className='entry-title'>{props.title}</h2>
        <p className='entry-dates'>
        {props.date}
        </p>
        <p className='entry-info'>{props.info}
        </p>
        </div>
    
    </article>
    
    </>

)
}
export default Entery;