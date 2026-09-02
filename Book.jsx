import "./Book.css"
import image from "../assets/react.svg";
const Book = ({props}) => {
  return (
    <div className='book'>
      <img src={image} width="100" height="100" alt="Book Image"/>
      <h2 style={{color:"red"}}>Title:{props.title}</h2>
      <h2 style={{color:"magenta"}}>Price:{props.price}</h2>
      <button style={{height:"50px", width:"100px", background:"greenyellow"}}>AddToCart</button>
    </div>
  )
}

export default Book 