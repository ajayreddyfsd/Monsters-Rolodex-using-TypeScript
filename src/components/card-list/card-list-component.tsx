//! jsx code
// import { Component } from "react";
// import './card-list-styles.css'
// import Card from "../card/card-component";

// const CardList = ({displayMonsters}) => {

//   return <div className="card-list">
//                     {
//           displayMonsters.map((monster) => {
//             return <Card key={monster.id} monster={monster}></Card>
//           })
//         }
//         </div>

// }

// export default CardList;

//! tsx code
import "./card-list-styles.css";
import Card from "../card/card-component";

//! defining a custom type by name - Monster
// Define the monster object shape
type Monster = {
  id: string;
  name: string;
  email: string;
  // Add other monster properties as needed
};

//! defining a custom type by name - CardListProps, which needs to be an array of "Monster Types"
type CardListProps = {
  displayMonsters: Monster[];
};

const CardList = ({ displayMonsters }: CardListProps) => {
  return (
    <div className="card-list">
      {displayMonsters.map((monster) => (
        <Card key={monster.id} monster={monster} />
      ))}
    </div>
  );
};

export default CardList;
