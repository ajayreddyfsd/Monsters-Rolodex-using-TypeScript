//! jsx code
// import "./card-component.css";

// const Card = ({ monster }) => {
//   const { id, name, email } = monster;

//   return (
//     <div key={id} className="card-container">
//       <img
//         alt="monster"
//         src={`https://robohash.org/${id}?set=set2&size=180x180`}
//       ></img>
//       <h2>{name}</h2>
//       <p>{email}</p>
//     </div>
//   );
// };

// export default Card;

//! tsx code
import "./card-component.css";

//! custom type creation by name - Monster
// Define the monster type (should match what you use in CardList)
type Monster = {
  id: string;
  name: string;
  email: string;
};

//! custom type creation by name - CardProps
type CardProps = {
  monster: Monster;
};

const Card = ({ monster }: CardProps) => {
  const { id, name, email } = monster;

  return (
    <div className="card-container">
      <img
        alt={`monster ${name}`}
        src={`https://robohash.org/${id}?set=set2&size=180x180`}
      />
      <h2>{name}</h2>
      <p>{email}</p>
    </div>
  );
};

export default Card;
