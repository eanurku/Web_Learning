import React from 'react'

class Counter extends React.Component {

    constructor(props){
        super(props)

        this.state={count:0}

        this.increment.bind(this)
    }

    increment(){
        this.setState((prevState,secondParameterIsProps)=>{
            console.log(secondParameterIsProps)
            return {count:prevState.count+1}}
        ,()=>console.log(this.props));
    }

    render() {
        return (
            <div>
                <h1>Count value={this.state.count}</h1>
                <button onClick={()=>this.increment()}>Increment</button>
            </div>
        )
    }
}

export default Counter;