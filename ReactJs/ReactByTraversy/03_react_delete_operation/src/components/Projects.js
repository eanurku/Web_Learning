import { Component } from "react";
import ProjectItem from "./ProjectItem";


class Projects extends Component {

    handleDelete(id){
        console.log("delete passed from child to parent")
        this.props.onDelete(id)
    }
    render() {
        let projectItems;
        if (this.props.projects)
            projectItems = this.props.projects.map(item => 
            
            <ProjectItem key={item.id} project={item} onDelete={this.handleDelete.bind(this)}></ProjectItem>)

        return (
            <div className="Projects">
                <ul>
                    {projectItems}
                </ul>
            </div>

        )
    }

}

export default Projects;