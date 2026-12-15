import {Component} from 'react';
import TodoItem from './TodoItem';


class Todos extends Component{
    render(){

        console.log(this.props.todos)
       let todosItems;
        if(this.props.todos){
            todosItems=this.props.todos.map(todo=><TodoItem key={todo.id} todo={todo}/>)
        }
        return(

            <div>
                Todos
                <ul>
                {todosItems}
                </ul>


            </div>
        )
    }
}

export default Todos