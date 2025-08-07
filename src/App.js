import './App.css';
import NavBar from './components/NavBar.js';
import React,{use, useState} from 'react';
import News from './components/News.js';
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

const App  = () => {

  const pageSize = 8
  const apiKey = process.env.REACT_APP_NEWS_API
  const [progress , setProgress] = useState(0)

    return (
      <div>
        <Router>
          <NavBar />
           <LoadingBar
              height={3}
              color="#f11946"
              progress={progress}
            />
          <Routes>
            <Route exact path="/" element={<News setProgress = {setProgress} apiKey = {apiKey} key = "general" pageSize={pageSize} country="us" category="general" badgeColor = "bg-danger"/>} />
            <Route exact path="/business" element={<News setProgress = {setProgress} apiKey = {apiKey} key = "business" pageSize={pageSize} country="us" category="business" badgeColor = "bg-danger"/>} />
            <Route exact path="/entertainment" element={<News setProgress = {setProgress} apiKey = {apiKey} key = "entertainment" pageSize={pageSize} country="us" category="entertainment" badgeColor = "bg-dark"/>} />
            <Route exact path="/health" element={<News setProgress = {setProgress} apiKey = {apiKey} key = "health" pageSize={pageSize} country="us" category="health" badgeColor = "bg-danger"/>} />
            <Route exact path="/science" element={<News setProgress = {setProgress} apiKey = {apiKey} key = "science" pageSize={pageSize} country="us" category="science" badgeColor = "bg-dark" />} />
            <Route exact path="/sports" element={<News setProgress = {setProgress} apiKey = {apiKey} key = "sports" pageSize={pageSize} country="us" category="sports" badgeColor = "bg-warning"/>} />
            <Route exact path="/technology" element={<News setProgress = {setProgress} apiKey = {apiKey} key = "technology" pageSize={pageSize} country="us" category="technology" badgeColor = "bg-success"/>} />
          </Routes>
        </Router>
      </div>
    );
}

export default App;