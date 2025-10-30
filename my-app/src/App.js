import  Footer from "./Component/Footer";
import  Header  from "./Component/Header";
import  NoteManager  from "./Component/NoteManager";
import  SearchNotes  from "./Component/SearchNotes";

import {useEffect, useState} from "react";
import './App.css';
import filterNotes from "./Component/FilterNotes";
import axios from "axios";


function App() {
  const[notes,setNotes]=useState([]);
  const[searchText,SetSearchText]=useState("");
const url="http://localhost:3000/notes";
 useEffect( ()=>{
 const fetchdata=async()=>
 {
  try{
  const res=  await  axios.get(url)
  setNotes(res.data);
  const filtered=filterNotes(res.data,searchText);
  setNotes(filtered);
    }
  catch(err)
     {
      console.log("error--"+err);            
     }
 };
 fetchdata();},  [searchText]);
 
function handleSearchNotes(obj)
{
  SetSearchText(obj.target.value);
}
function handleClearNotes()
{
  SetSearchText("");
}
  return (
    <div className="App">
       <Header>        
        <SearchNotes SearchText={searchText}
        onSearchNotes={handleSearchNotes}
        onClearNotes={handleClearNotes}/>
       </Header><hr/>
       <NoteManager notess={notes}/>
       <hr/>
      <Footer/>
    </div>
  );
}
export default App;
