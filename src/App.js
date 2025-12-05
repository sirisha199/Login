import { Component } from "react";
import "./App.css"
class App extends Component{
    state={isLoggin:true}
authonButton=()=>{
const {isLoggin}=this.state;
if(isLoggin===true){
    return <button>loggin</button>
    
                 
            
}
else{
    return  <button>loggout</button>
          
    

}

    }
    render(){
        return(
            <div className="container">
                <h1>User details</h1>
                {this.authonButton()}
            </div>

        )
    }
}
export default App