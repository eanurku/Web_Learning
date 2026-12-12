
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
          id: 1,
          title: 'Business Website',
          category: 'Web Design'
        },
        {
          id: 2,
          title: 'Social App',
          category: 'Mobile Development'
        },
        {
          id: 3,
          title: 'Ecommerce Shopping Cart',
          category: 'Web Development'
        }]
      }
      );

  }

  handleAddProject(newProject){

    console.log("parent component:")
    console.log(newProject)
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
