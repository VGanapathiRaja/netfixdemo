import './App.css';
import Footer from './Components/Footer/Footer';
import Header from './Components/Header/Header';
import Herosec from './Components/Home/Herosec';
import Userinfo from './Components/Userinfo/Userinfo';

function App() {
  return (
    <>
      <Header/>
        <Herosec/>
        <Userinfo/>
      <Footer/>
    </>
  );
}

export default App;
