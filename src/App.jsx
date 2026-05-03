import React, { useEffect, useState } from 'react'
import Quote from "./Components/Quote.jsx"
import "./App.css"

function App() {
  const [isLoading, setIsLoading] = useState(false)
  const [quotes, setQuotes] = useState([])
  const [currPage, setCurrPage]= useState(1);
  const [isNextPage, setIsNextPage] = useState(true)

  useEffect(()=>{
    const loadQuotes = async ()=>{
      try {
        setIsLoading(true)
        const response = await fetch(`https://api.freeapi.app/api/v1/public/quotes?page=${currPage}&limit=10`)
        const jsonData = await response.json();
        
        // set the fetched qutoes data from jsonData.data.data
        setQuotes((pre_value)=>([...pre_value, ...jsonData.data.data]));
        //set isNextPage 
        setIsNextPage(jsonData.data.nextPage)

      } catch (error) {
        console.error(error)

      } finally {
        setIsLoading(false)
      }
    }

    loadQuotes();
  },[currPage])

  return (
    <>
    <div className='container'>
      <h1 className='title'>Famous Quotes</h1>
      <div className='quotes'>
        {quotes.map((quote,index)=>(
        <Quote key={index} author={quote.author} tags={quote.tags}  content={quote.content}/>
        ))}
      </div>
      <div>
        {isLoading ? (
          <div className='loader'></div>
        ): (
          <button 
          disabled={!isNextPage}
          onClick={()=> setCurrPage((pre)=>pre + 1)}
          className='load-more-btn'
          >Load More </button>
        )}
      </div>
    </div>
      </>
  ) 
}

export default App