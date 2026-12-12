import { Component } from "react";
import ProjectItem from "./ProjectItem";


class Projects extends Component {

    
    render() {
        let projectItems;
        if (this.props.projects)
            projectItems = this.props.projects.map(item => <ProjectItem key={item.title} project={item}></ProjectItem>)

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