import { Component } from "react";


class ProjectItem extends Component {
    render() {
        return (

            <li className="projectItem">
                <strong>{this.props.project.title}</strong> : {this.props.project.category}
            </li>

        )
    }

}

export default ProjectItem;