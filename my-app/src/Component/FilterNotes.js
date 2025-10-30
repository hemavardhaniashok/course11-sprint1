export default function filterNotes(notes,searchText)
{
   if(!searchText) 
     return notes;
   else{
    const result=notes.filter((note)=>
    note.title?.toLowerCase().includes(searchText.toLowerCase()));
    return result;
   }
}