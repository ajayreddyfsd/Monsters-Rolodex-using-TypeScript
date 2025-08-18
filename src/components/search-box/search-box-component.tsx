//! jsx code
// import { Component } from "react";
// import './search-box-styles.css'

// const SearchBox = ({onSearchChange}) => {
//     return <input className='search-box' type="search" placeholder='search monsters' onChange={onSearchChange}></input>
// }

// export default SearchBox;

//! tsx code
import { ChangeEvent } from "react"; //$ like we have the types for different types of data. we have this type for DOM events
import "./search-box-styles.css";

//! defining a custom type by name - SearchBoxProps
//? basically we are just defining what type each item in the props needs to be. thats it
//? first one is a string, second one is an optional string and third one is a function that takes in input and return nothing
type SearchBoxProps = {
  className: string;
  placeholder?: string;
  onChangeHandler: (event: ChangeEvent<HTMLInputElement>) => void;
};

const SearchBox = (props: SearchBoxProps) => {
  const { className, placeholder, onChangeHandler } = props;

  return (
    <input
      className={`search-box ${className}`}
      type="search"
      placeholder={placeholder}
      onChange={onChangeHandler}
    />
  );
};

export default SearchBox;
