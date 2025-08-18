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
//! useState for local component memory
//! useEffect for side things
//! changeEvent is the react component, we use it when we wanna handle events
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
  const [monsters, setMonsters] = useState<Monster[]>([]); //! type is an array of monsters. and the default is an empty array
  const [filteredMonsters, setFilterMonsters] = useState(monsters);

  //! getting the data and setting the "monsters" state variable
  //! activated when the component is mounted
  useEffect(() => {
    const fetchUsers = async () => {
      const users = await getData<Monster[]>(
        "https://jsonplaceholder.typicode.com/users"
      );
      setMonsters(users);
    };

    fetchUsers(); //! calls the above func which is inside the useEffect()
  }, []);

  //! this side effect gets activated when there is a change in monsters-array or when there is a change in the searchField
  //! and the sets the "filteredMonsters" state variable accordingly
  useEffect(() => {
    const newFilteredMonsters = monsters.filter((monster) => {
      return monster.name.toLocaleLowerCase().includes(searchField);
    });

    setFilterMonsters(newFilteredMonsters);
  }, [monsters, searchField]);

  //! what is this doing
  //! it is simply and continuously taking the input that the user is typing inside the search box
  //! and updating the "searchField" state var accordingly
  //! and as soon as that state-var is updated, the 2nd useEffect triggers and updates the "filteredMonsters" state-var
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
      <CardList displayMonsters={filteredMonsters} />
    </div>
  );
};

export default App;
