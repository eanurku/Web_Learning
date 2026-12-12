
import './App.css';
import React, { Component } from 'react'
import Projects from './components/Projects';
import AddProject from './components/AddProject';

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
          
          title: 'Business Website',
          category: 'Web Design'
        },
        {
          
          title: 'Social App',
          category: 'Mobile Development'
        },
        {
          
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
  render() {
    return (

      <div className="App">
        My App
        <AddProject  addProject={this.handleAddProject.bind(this)}       projects={this.state.projects} />
        <Projects projects={this.state.projects} />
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
