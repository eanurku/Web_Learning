import React from 'react'

class Destructuring_C extends React.Component{


    render(){

        const{name,hero}=this.props;
        
        return (
        <div>
            <h1>destructuring props... {name} a.ka. {hero}</h1>
        </div>
        )
    }
}

export default Destructuring_C;