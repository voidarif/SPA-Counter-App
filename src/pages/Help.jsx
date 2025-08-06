import {useState, useEffect} from 'react'

import Layout from "../components/layout/Layout";

function Help() {
   const [state, setState] = useState({});

   const [name, setName] = useState('Arif');

  useEffect(()=>{
    setTimeout(()=>{
      setState({name: 'Arif'});
    },3000);
    console.log('set timeout');
  }, []);


  console.log('Rendering');


  const data = [
    {
      name: 'arif',
      email: 'arif@gmail.com'
    },
    {
      name: 'fahim',
      email: 'fahim@gmail.com'
    },
    {
      name: 'nur',
      email: 'nur@gmail.com'
    },
  ]

  
  
  return (
    <Layout>
      {/* {name && <h1>Hello {name}, I am Help Page</h1>}
      {!name && <h1>Hello Guest, I am Help Page</h1>} */}

      {
        state.name ? <h1>Hello {state.name}, I am Help Page</h1> : <h1>Hello Guest, I am Help Page</h1>
      }

      {
        data.length > 0 ? (
        <ul>
        {data.map(item => <li>{item.name}, {item.email}</li>)}
      </ul>
        ) : <p>There are no data</p>
      }


    </Layout>
  );
}

export default Help;
