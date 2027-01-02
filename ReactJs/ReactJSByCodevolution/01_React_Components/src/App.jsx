
import Greet_C from './class_components/01_Greet_C'
import Greet_F,{Greet_new_F} from './func_components/01_Greet_F'

import Hello_JSX_F,{Hello_JSX_Original_F} from './func_components/02_JSX'

import Greet_Props_C from './class_components/02_Gree_props_C'
import Greet_Props_F from './func_components/03_Gree_props_F'

import EventHandling_C from './class_components/EventHandling_C'
import EventHandling_F from './func_components/EventHandling_F'

import Counter from './class_components/Counter'


export default function App() {


    return (
        <div>
            <Greet_C/>
            <Greet_F/>
            <Greet_new_F/>

            <Hello_JSX_F/>
            <Hello_JSX_Original_F/>

            <Greet_Props_C name="chandu" hero="champ"/>
            <Greet_Props_C name="karan" hero="old champ"/>
            <Greet_Props_C name="monu" hero="new champ"/>

            <Greet_Props_F name="chandu" hero="kramnik"/>

            <Counter/>

            <EventHandling_C />
            <EventHandling_F />
        </div>

    )
}

