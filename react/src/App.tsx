import Header from "./component/headercustom"
import Welcome from "./component/Welcome"
import ProfileCard from "./component/ProfileCard"
import Counter from "./component/Counter"
function App () {

  return (
    <div style={{padding: '16px 32px'}}>
    <>
    <Header/>
    <Welcome/>
    <h2>Hello ini React..</h2>
    <Counter/>
    <ProfileCard/>
    <ProfileCard/>
    <ProfileCard/>
    
    </>
    </div>
  );
};

export default App;