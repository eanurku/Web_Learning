import React from 'react'

class EventHandling_C extends React.Component {


    constructor(props){

        super(props)
        this.state={
            message:"testing message"
        }

        //Approach 3
        this.handleClick3.bind(this)
    }

    handleClick() {
        console.log("clicked from class component")
        //change state
        this.setState({
            message:"new mess"
        })
    }

    handleClick3() {
        console.log("clicked from class component")
        //change state
        this.setState({
            message:"new mess"
        })
    }

  //Approach 4
   handleClick4=()=>{
        console.log("clicked from class component")
        this.setState({
            message:"new messy"
        })
    };

    render() {
        return (
            <div>
                <h2>{this.state.message}</h2>

                
                {/* this button will not work as function is not binded to this object */}
                <button onClick={this.handleClick}>Click not working</button> 

                 {/* Approach 1 Binding function to current class object */}
                <button onClick={this.handleClick.bind(this)}>Click approach 1</button>

                {/* Approach 2 use arrow function */}
                <button onClick={()=>this.handleClick()}>Click approach 2</button>

                {/* Approach 3 */}
                <button onClick={this.handleClick3}>Click Approach 3</button>
                
                {/* Approach 4 */}
                <button onClick={this.handleClick4}>Click</button>

            </div>
        )
    }

}

export default EventHandling_C;