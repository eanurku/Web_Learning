import { Component } from "react";
import "../App.css";


class ProjectItem extends Component {


    handleDelete(id,e){
        console.log("delete clicked")

        // call the delete function from parent component
        this.props.onDelete(id)
    }
    render() {
        return (

            <li className="projectItem">
                <strong>{this.props.project.title}</strong> : {this.props.project.category}
                <a href="#" className="btn-danger"  onClick={this.handleDelete.bind(this,this.props.project.id)}>X</a>
            </li>

        )
    }

}

export default ProjectItem;