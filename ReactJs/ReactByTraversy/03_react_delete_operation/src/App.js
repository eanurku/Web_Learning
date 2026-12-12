
import './App.css';
import React, { Component } from 'react'
import Projects from './components/Projects';
import AddProject from './components/AddProject';
import { v4 as uuidv4 } from 'uuid';

class App extends Component {

  constructor() {
    super();

    this.state = {
      projects: []
    }
  }

  componentDidMount(){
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
      </div>
    )
  }

}

export default App;






// function App() {
//   return (
//     <div className="App">
//       My App

//     </div>
//   );
// }

// export default App;
