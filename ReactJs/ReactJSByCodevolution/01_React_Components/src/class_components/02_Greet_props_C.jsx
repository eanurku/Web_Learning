import React from 'react'

class Greet_Props_C extends React.Component{

    render(){
        const {name,hero}=this.props;

        console.log(name+" "+hero)

        return (
            <div>
                <h1>Welcome {this.props.name} a.k.a. {this.props.hero}</h1>
            </div>
        )
    }
}

export default Greet_Props_C