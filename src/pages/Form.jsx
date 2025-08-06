import { useState } from "react";

import Layout from "../components/layout/Layout";
import DynamicForm from "../components/dynamicForm/DynamicForm";

function Form(){

    const [formStates, setFormStates] = useState({
        name: 'arif',
        email: 'arif@gmail.com',
        phone: '4423423',
    });

    const handleChange = (event) =>{
        setFormStates({
            ...formStates,
            [event.target.name]: event.target.value,
        })
    }



    const handleSubmit = (event) =>{
        event.preventDefault();
        console.log(formStates);
    }

    return( 
        <Layout>
               <h1>Hello This is form Page</h1>

            {/* <form onSubmit={handleSubmit}>
                <div>
                    <label>Enter your name</label>
                    <input type="text" name="name" placeholder="John Doe" value={formStates.name} onChange={handleChange} />
                </div>

                <div>
                    <label>Enter your email</label>
                    <input type="text" name="email" placeholder="test@info.com" value={formStates.email} onChange={handleChange} />
                </div>

                <div>
                    <label>Enter your Phone</label>
                    <input type="text" name="phone" placeholder="01283839" value={formStates.phone} onChange={handleChange}/>
                </div>

                <div>
                    <button type="submit">Submit</button>
                </div>
            </form> */}

            <DynamicForm />
            </Layout>
    )
}

export default Form;