import Layout from "../components/layout/Layout";
import { useState } from "react";
import DisplayCount from "../components/buttons/display-count/DisplayCount";
import Buttons from "../components/buttons/Buttons";
import UpdateIncrementDecrement from "../components/update-inc/UpdateIncrementDecrement";

function About() {
  let [count, setCount] = useState(0);

  let [incrementValue, setIncrementValue] = useState(10);
  let [decrementValue, setdecrementValue] = useState(5);

  function increment() {
    setCount(count + incrementValue);
  }
  function decrement() {
    setCount(count - decrementValue);
  }

  function handleIncrementChange(event) {
    setIncrementValue(parseInt(event.target.value));
  }

  function handleDecrementChange(event) {
    setdecrementValue(parseInt(event.target.value));
  }

  return (
    <Layout>
      <h1>Hello, I am About Page</h1>

      <DisplayCount count={count} />
      <UpdateIncrementDecrement
        incrementValue={incrementValue}
        decrementValue={decrementValue}
        handleIncrementChange={handleIncrementChange}
        handleDecrementChange={handleDecrementChange}
      />
      <Buttons increment={increment} decrement={decrement} />
    </Layout>
  );
}

export default About;
