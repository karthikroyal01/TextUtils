import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
import TextBar from './components/TextBar';
import Alert from './components/Alert';
import React, { useState } from 'react';
 // import {
  // BrowserRouter as Router,
   // Switch,
   // Link,
   // Route
 // } from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });

    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
      showAlert('Dark mode has been enabled', 'success');
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert('Light mode has been enabled', 'success');
    }
  };

  return (
  <>
  {/* 
  <Router>
    <Navbar mode={mode} toggleMode={toggleMode} />
    <Alert alert={alert} />

    <div className='container my-4'>
      <Switch>
        <Route exact path='/about'>
          <About mode={mode} />
        </Route>

        <Route exact path='/'>
          <TextBar heading="Enter your text" mode={mode} showAlert={showAlert} />
        </Route>
      </Switch>
    </div>
  </Router>
  */}

  <div className='container my-4'>
     <Navbar mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} />
    <TextBar heading="Enter your text" mode={mode} showAlert={showAlert} />
  </div>
</>
  )
}

export default App;