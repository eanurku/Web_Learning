import { Component, createRef } from 'react';

class AddProject extends Component{



    constructor(){
        super()
        this.state=({
            newProject:{}
        })

        this.titleRef=createRef()
        this.categoryRef=createRef()

    }


    handleSubmit(e){
        e.preventDefault()
        this.setState({
            newProject:{
                id:4,
                title:this.titleRef.current.value,
                category:this.categoryRef.current.value

            }
        },function(){
            this.props.addProject(this.state.newProject)
        })
    }
    render(){

        let projectCategories;
        if(this.props.projects)
            projectCategories=this.props.projects.map(item=>
        
                <option key={item.category} value={item.category}>{item.category}</option>
            )

        return(

            <div>
                <h1>Add Project</h1>
                <form onSubmit={this.handleSubmit.bind(this)}>

                    <label>Title</label><br/>
                    <input type='text' name='title' ref={this.titleRef}/><br/>

                    <label >Category</label><br/>
                    <select name="category" ref={this.categoryRef}>
                        {projectCategories}
                    </select><br/>

                    <input type='submit' value='Submit'/>
                </form>
            </div>
        )
    }
}

export default AddProject;