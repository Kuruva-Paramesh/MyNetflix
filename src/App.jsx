
import './App.css'
import PageHeader from "./components/PageHeader/PageHeader.jsx";
import Content from "./components/content/content.jsx";
import Movies from "./components/mymovies/movies.jsx";
import Box from "./components/box/box.jsx";
import Foot from "./components/footor/Foot.jsx";
function App() {
 return(
    <div className="body">
  < div className="body1">
     <PageHeader/>
      <Content/>
      </div>
< div className="body2">

      <Movies/>
      <Box/>
      <Foot/>
  </div>
  </div> 
 );
}

export default App;
