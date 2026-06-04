import ProfileCard from "./ProfileCard";
import "./App.css";

function App() {
  return (
    <>
    <h1 className="title">Team Profiles</h1>
    <div className="container">
        

      <ProfileCard
        image="https://i.pravatar.cc/150?img=3"
        name="Sai"
        role="React Developer"
        age={22}
        isAvailable={true}
        description="Learning React and building projects."
      />

      <ProfileCard
        image="https://i.pravatar.cc/150?img=12"
        name="Ravi"
        role="Frontend Developer"
        age={24}
        isAvailable={true}
        description="Passionate about HTML, CSS and JavaScript."
      />

      <ProfileCard
        image="https://i.pravatar.cc/150?img=7"
        name="Krishna"
        role="Full Stack Developer"
        age={26}
        isAvailable={false}
        description="Builds complete web applications."
      />

      <ProfileCard
        image="https://i.pravatar.cc/150?img=8"
        name="Ajay"
        role="UI Designer"
        age={23}
        isAvailable={true}
        description="Creates beautiful user interfaces."
      />

      <ProfileCard
        image="https://i.pravatar.cc/150?img=9"
        name="Preeti"
        role="Backend Developer"
        age={25}
        isAvailable={false}
        description="Works with servers and databases."
      />

      <ProfileCard
        image="https://i.pravatar.cc/150?img=15"
        name="John"
        role="Software Engineer"
        age={28}
        isAvailable={true}
        description="Develops scalable applications."
      />

    </div>
    </>
  );
}

export default App;