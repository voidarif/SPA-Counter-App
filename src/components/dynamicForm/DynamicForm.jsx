import { useState } from "react";

const fomrFields = {

    name: {
        type: 'text',
        label: 'What is your name?',
        placeholder: 'John Doe',
    },

    email: {
        type: 'email',
        label: 'What is your email?',
        placeholder: 'john@example.com',
    },

    phone: {
        type: 'tel',
        label: 'What is your phone?',
        placeholder: '+880182883838',
    },

    password: {
        type: 'password',
        label: 'Enter password',
        placeholder: 'Enter placeholder'
    },
    birhtDay: {
        type: 'date',
        label: 'Enter DOB',
        placeholder: '01-06-1999'
    }

}

//step no 1 - transform the object as our need

const transformObject = (obj)=>{
   return Object.keys(obj).reduce((acc, cur) =>{
    acc[cur] = {
        ...obj[cur],
        value: '',
    };
    return acc;
   }, {});
}

const mapObjectToArray = (obj)=>{
    const arr = Object.keys(obj);
   return arr.map((key) => ({ name: key, ...obj[key]}));
}



const DynamicForm = () =>{
    const [formState, setFormState] = useState(transformObject(fomrFields));
    const formData = mapObjectToArray(formState);

    const handleSubmit = (event) =>{
        event.preventDefault();
        
        const values = Object.keys(formState).reduce((acc, cur)=>{
            acc[cur] = formState[cur].value;
            return acc
        },{})

        console.log(values);
    }

    const handleChange = (event) =>{
        setFormState({
            ...formState,
            [event.target.name]: {
               ...[event.target.name],
               value: event.target.value, 
            }
        })
    }
    
    

    return (
        <form onSubmit={handleSubmit}>
            {formData.map((item, index)=>(
                <div key ={index}>
                    <label>{item.label}</label>
                    <input type={item.type} name={item.name} placeholder={item.placeholder} value={item.value} onChange={handleChange} />
                </div>
            ))}

            <button type="submit" >Submit</button>
        </form>
    );
}

export default DynamicForm;