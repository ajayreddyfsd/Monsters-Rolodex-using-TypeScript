//! js code
// import {Component, useEffect} from 'react';
// import './App.css';
// import CardList from './components/card-list/card-list-component';
// import SearchBox from './components/search-box/search-box-component';
// import React from 'react';
// import { useState } from 'react';

// const App = () => {

//   console.log('render')

//   const [monsters, setMonsters] = useState([])
//   const [displayMonsters, setDisplayMonsters] = useState([])

//   useEffect(() => {
//     fetch('https://jsonplaceholder.typicode.com/users/')
//     .then(x => x.json())
//     .then(y => {
//       setMonsters(y)
//       setDisplayMonsters(y)
//     })}, [])

//   const onSearchChange = (event) => {
//     console.log(event.target.value)
//     if(event.target.value.length !== 0){
//       let filteredMonsters = monsters.filter(monster => monster.name.toLowerCase().includes(event.target.value.toLowerCase()) )
//       setDisplayMonsters(filteredMonsters)
//     }else{
//       setDisplayMonsters(monsters)
//     }
//   }

//   return <div className="App">
//          <h1 className="app-title eater-regular">Monsters Rolodex</h1>
//          <SearchBox onSearchChange={onSearchChange}></SearchBox>
//          <CardList displayMonsters={displayMonsters}></CardList>
//   </div>

//   }

// export default App

//! tsx code
import { useState, useEffect, ChangeEvent } from "react";

import CardList from "./components/card-list/card-list-component";
import SearchBox from "./components/search-box/search-box-component";

import { getData } from "./utils/data.utils";
import "./App.css";

export type Monster = {
  id: string;
  name: string;
  email: string;
};

const App = () => {
  const [searchField, setSearchField] = useState("");
  const [monsters, setMonsters] = useState<Monster[]>([]);
  const [filteredMonsters, setFilterMonsters] = useState(monsters);

  useEffect(() => {
    const fetchUsers = async () => {
      const users = await getData<Monster[]>(
        "https://jsonplaceholder.typicode.com/users"
      );
      setMonsters(users);
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    const newFilteredMonsters = monsters.filter((monster) => {
      return monster.name.toLocaleLowerCase().includes(searchField);
    });

    setFilterMonsters(newFilteredMonsters);
  }, [monsters, searchField]);

  const onSearchChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const searchFieldString = event.target.value.toLocaleLowerCase();
    setSearchField(searchFieldString);
  };

  return (
    <div className="App">
      <h1 className="app-title">Monsters Rolodex</h1>

      <SearchBox
        className="monsters-search-box"
        onChangeHandler={onSearchChange}
        placeholder="search monsters"
      />
      <CardList monsters={filteredMonsters} />
    </div>
  );
};

export default App;
