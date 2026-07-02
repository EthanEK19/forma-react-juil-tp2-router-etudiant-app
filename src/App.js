import {Route, Routes, BrowserRouter, useParams, useNavigate } from "react-router-dom"
import './App.css';
import Navigation from "./Router";
import Students from "./pages/Students";
import Student from "./pages/Student";

function App() {
  return (
     
    <div className="App">
        <h1> Etudiant APP </h1>  
       
           <BrowserRouter>

           <Navigation />
    
             <Routes>

              <Route  path="/" element={<Navigation />} />
                

              <Route index element ={<Home />} />

              <Route  path="students" element={<Students />} />

              <Route path="student/:id" element={<Student />} />
             
            </Routes>
           
           </BrowserRouter>

 
        
    </div>
  );
}

function Product(){
  const {id} = useParams();
  return <h3> Produit {id} </h3>
}

function Home(){
  return(
    <>
    
    </>
  )
}



export default App;