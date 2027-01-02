
import Greet_C from './class_components/01_Greet_C'
import Greet_F,{Greet_new_F} from './func_components/01_Greet_F'

import Hello_JSX_F,{Hello_JSX_Original_F} from './func_components/02_JSX'

import Greet_Props_C from './class_components/02_Greet_props_C'
import Greet_Props_F from './func_components/03_Greet_props_F'

import EventHandling_C from './class_components/04_EventHandling_C'

import Counter from './class_components/03_Counter'

import EventBinding_C from './class_components/05_EventBinding_C'
import EventBinding_F from './func_components/04_EventBinding_F'

import  Destructuring_C  from './class_components/06_Destructuring_C'

export default function App() {


    return (
        <div>
            {/* creating class and  functional components */}
            <Greet_C/>
            <Greet_F/>
            {/* creating  functional components using arrow function*/}
            <Greet_new_F/>

            {/* React code without JSX and with JSX */}
            <Hello_JSX_F/>
            <Hello_JSX_Original_F/>

            {/*passing data to components using props */}
            <Greet_Props_C name="chandu" hero="champ"/>
            <Greet_Props_C name="karan" hero="old champ"/>
            <Greet_Props_C name="monu" hero="new champ"/>


            <Greet_Props_F name="chandu" hero="kramnik"/>

            {/* create/use state for a component */}
            <Counter name="anu"/>

            {/* create event handlers  */}
            <EventHandling_C/>

            {/* Access current Object by Event handlers using Binding */}
            <EventBinding_C/>
            <EventBinding_F />

            <Destructuring_C name="anu" hero="champ"/>


        </div>

    )
}

