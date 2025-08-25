import React from "react";
import SubjectList from "./components/Bai1/SubjectList"; 
import Login from "./components/bai2/Login";
import Button from "./components/bai3/Button";
import ClickCounter from "./components/bai4/ClickCounter";
import DarkLight from "./components/Bai6/DarkLight";
function App() {
  return (
    <div>
      <h1>Bai 1</h1>
      <SubjectList />

      <h1>---------------------------------------------------------</h1>


      <h1>Bai2</h1>
      <Login/>

      <h1>---------------------------------------------------------</h1>


      <h1>Bai3</h1>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="success">Success</Button>
      <Button variant="warning">Warning</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="info">Info</Button>
      <Button variant="light">Light</Button>
      <Button variant="dark">Dark</Button>
      <Button variant="link">Link</Button>

      <h1>---------------------------------------------------------</h1>


      <h1>Bai4</h1>
      <ClickCounter/>

      <h1>---------------------------------------------------------</h1>


      <h1>Bai6</h1>
      <DarkLight/>

      <h1>---------------------------------------------------------</h1>

    </div>
  
    
  );
}

export default App;
