import React from 'react'

class EventHandling_C extends React.Component {

    constructor(props){
        super(props)
    }

    handleclick(){
        console.log("clicked...")
    }


    render() {
        return <div>
            <button onClick={this.handleclick}>click</button>
        </div>
    }
}


export default EventHandling_C;