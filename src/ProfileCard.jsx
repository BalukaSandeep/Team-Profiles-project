function ProfileCard(props) {
  return (
    <div className="card">
      <img
        src={props.image}
        alt="profile"
        className="profile-img"
      />

      <h1>{props.name}</h1>

      <h3>{props.role}</h3>

       <p>Age: {props.age}</p>

      <p>
         Available:
        {props.isAvailable ? " Yes" : " No"}
      </p>


      <p>{props.description}</p>

      <div className="links">
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </div>
  );
}

export default ProfileCard;