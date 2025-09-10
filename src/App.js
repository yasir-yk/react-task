import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import Content from './components/Content';

function App() {
  return (
    <div className="App h-100 d-flex flex-column justify-content-between">
     <Header/>
      <main className="row h-100">
        <Content/>
        <Sidebar/>
     </main>
     <Footer/>
    </div>
  );
}

export default App;
