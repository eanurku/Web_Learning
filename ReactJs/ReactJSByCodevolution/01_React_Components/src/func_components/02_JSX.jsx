import React from 'react'

const Hello_JSX_F=()=>{

    return <div>
        <h1>hello Jsx</h1>
    </div>

}


export const Hello_JSX_Original_F=()=>{

    return React.createElement(
        'div',
        {style:{color:"red"}},
        React.createElement('h1',{className:"myclass"},"Hello original Jsx"))

}

export default Hello_JSX_F;