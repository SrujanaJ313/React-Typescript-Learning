import "./App.css";
// import Greet from "./components/Greet";
// import Heading from "./components/Heading";
// import Oscar from "./components/Oscar";
// import Person from "./components/Person";
// import PersonList from "./components/PersonList";
// import Status from "./components/Status";
// import { useState } from "react";
import ColorChange from "./components/ColorChange";
import Login from "./components/Login";

//When you hover the App function, it shows returning JSX element which is type inference
function App() {
  const personName = {
    firstName: "Bruce",
    lastName: "Wayne",
  };

  const personNames = [
    {
      firstName: "Bruce",
      lastName: "Wayne",
    },
    {
      firstName: "Walter",
      lastName: "Wayne",
    },
    {
      firstName: "Jane",
      lastName: "Wayne",
    },
  ];
  return (
    <>
      {/* <Greet name="Paul" messageCount={10} isLoggedIn={false} />  */}
      {/* <Person name={personName} />
      <PersonList name={personNames} />
      <Status status="loading" />
      <Heading>PlaceHolder Text</Heading>
      <Oscar>
        <Heading>Oscar goes to Leaonardo Davinci!!!</Heading>
      </Oscar>
      <Greet name="Optional Props Defining with ?:" isLoggedIn={false} /> */}
      {/* <ColorChange /> */}
      <Login />
    </>
  );
}

export default App;
