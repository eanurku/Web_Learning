import { Component, createRef } from 'react';
import { v4 as uuidv4 } from 'uuid';

class AddProject extends Component{


    static defaultProps={
        categories:['Web Design','Web Development','Mobile Development']
    }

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
                id:uuidv4(),
                title:this.titleRef.current.value,
                category:this.categoryRef.current.value

            }
        },function(){
            this.props.addProject(this.state.newProject)
        })
    }
    render(){

        let projectCategories;
        if(this.props.categories)
            projectCategories=this.props.categories.map(item=>
        
                <option key={item} value={item}>{item}</option>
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