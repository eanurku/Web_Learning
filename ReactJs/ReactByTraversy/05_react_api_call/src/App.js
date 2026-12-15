
import './App.css';
import React, { Component } from 'react'
import PropTypes from 'prop-types';
import Projects from './components/Projects';
import AddProject from './components/AddProject';
import { v4 as uuidv4 } from 'uuid';
import Todos from './components/Todos';

class App extends Component {

  constructor() {
    super();

    this.state = {
      projects: []
    }
  }


  getProjects(){
    this.setState({
      
      projects:[
        {
          id:uuidv4(),
          title: 'Business Website',
          category: 'Web Design'
        },
        {
          id:uuidv4(),
          title: 'Social App',
          category: 'Mobile Development'
        },
        {
          id:uuidv4(),
          title: 'Ecommerce Shopping Cart',
          category: 'Web Development'
        }]
      }
      );
  }

  getTodos(){

    fetch("https://jsonplaceholder.typicode.com/todos")
    .then(resp=>resp.json())
    .then(data=>this.setState({todos:data}))
    .catch(err=>console.log(err))
  }


  componentDidMount(){

    this.getProjects();
    this.getTodos();

  }

  handleAddProject(newProject){

    console.log("parent component:")
    console.log(newProject)

    let projects = [...this.state.projects];
    projects.push(newProject);
    this.setState({ projects: projects });

  }

  handleDelete(id){

    console.log("finally got the delete id "+id)

    let results = this.state.projects.filter(project=>project.id!=id)
    this.setState({projects:results})


  }


  render() {
    return (

      <div className="App">
        My App
        <AddProject  addProject={this.handleAddProject.bind(this)}       projects={this.state.projects} />
        <Projects projects={this.state.projects} onDelete={this.handleDelete.bind(this)}/>

        <Todos todos={this.state.todos}/>
      </div>
    )
  }

}


App.propTypes={
  projects:PropTypes.string,
  onDelete:PropTypes.func
}
export default App;

