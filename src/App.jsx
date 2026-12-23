import { MyButtton } from "./experiments/Button";
// import UserList from "./experiments/UserList"; //To be changed when testing a new experiment
import { ShoppingList } from "./experiments/ProductLIst";
import { useState } from "react";

const App = () => {
  return (
    <>
    {/* <UserList /> //To be changed when testing a new experiment */}
    <h2>Welcome to the testing phase</h2>
    <MyButtton />
    <ShoppingList />
    </>
  );
};


export default App;
