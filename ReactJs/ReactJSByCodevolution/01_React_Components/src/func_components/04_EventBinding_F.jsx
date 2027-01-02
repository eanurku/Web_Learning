

function EventBinding_F() {


    function handleClick(){
        console.log("clicked from functional component");
    }


    return (
        <div>
            <button onClick={handleClick}>Click</button>
        </div>
    )

}

export default EventBinding_F;