import {Link} from 'react-router-dom'

function Pages(){
    return(
        <div>
            <h1> About page</h1>
            <a href ="/"> Go to Home </a>
            <br/>
            <Link to={"/"}>Go to home with link</Link>
        </div>
    )
}