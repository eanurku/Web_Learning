import React from 'react'

class EventHandling_C extends React.Component {


    constructor(props){

        super(props)
        this.state={
            message:"testing message"
        }

        //Approach 3
        // this.handleClick.bind(this)
    }

    // handleClick() {
    //     console.log("clicked from class component")
    //     //change state
    //     this.setState({
    //         message:"new mess"
    //     })
    // }

  //Approach 4
   handleClick=()=>{
        console.log("clicked from class component")
        this.setState({
            message:"new messy"
        })
    };
    render() {
        return (
            <div>
                <h2>{this.state.message}</h2>

                {/* 
                this button will not work as function is not binded to this object
                <button onClick={this.handleClick.bind(this)}>Click</button>  */}

                 {/* Approach 1 Binding function to current class object
                <button onClick={this.handleClick.bind(this)}>Click</button> */}

                {/* Approach 3 set Binding in constructor
                <button onClick={()=>this.handleClick()}>Click</button> */}

                {/* Approach 4 */}
                <button onClick={this.handleClick}>Click</button>

            </div>
        )
    }

}

export default EventHandling_C;