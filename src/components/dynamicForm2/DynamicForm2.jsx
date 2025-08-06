import { useState } from "react";

const fomrFields = {
    name: {
        type: 'name',
        label: 'What is your name?',
        placeholder: 'Enter your name',
    },

    email: {
        type: 'email',
        label: 'What is your email?',
        placeholder: 'Enter your email',
    },

    phone: {
        type: 'tel',
        label: 'What is your phone?',
        placeholder: 'Enter your phone',
    },

}

//transform object as our need

function transformObject(obj){
    return Object.keys(obj).reduce((acc, cur)=>{
        acc[cur] = {
            ...obj[cur],
            value: '',
        }
        return acc;
    }, {})
}

function mapObjectToArray(obj){
    const arr = Object.keys(obj);
    return arr.map((key)=>({name: key, ...obj[key]}));
}

export const DynamicForm2 = ()=>{
    const [formState, setFormState] = useState(transformObject(fomrFields));

    const formData = mapObjectToArray(formState);

    const handleSubmit = (event)=>{
        return event.preventDefault();

    }

    //update setFormState according event change

    const handleChange = (event) =>{
        setFormState({
            ...setFormState,
            [event.target.name] :{
                ...[event.target.name],
                value: event.target.value
            }
        });
    }

    return (
        <>
            <h1>This is form page 2 (dynamic)</h1>

            <form onSubmit={handleSubmit}>
                
                    {formData.map((item)=>(
                        <div>
                        <label>{item.label}</label>
                        <input type={item.type} placeholder={item.placeholder} onChange={handleChange} />
                        </div>
                    ))}

                    <div>
                        <button type="submit">Submit</button>
                    </div>
            </form>
            </>
    )
}