import React,{ useState } from 'react'
import Api from './Api.jsx'

function Page() {
    const [input,setInput] = useState("")
    const [weather,setWeather] = useState(null)
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)


    const handleInput = (e)=>{
        setInput(e.target.value)
        
    }
    const handleSearch = async ()=>{
        if(!input.trim() === "") return 
        try {
            setLoading(true)
            setError("")

            const data = await Api(input)
            setWeather(data)
            
        } catch (error) {
            setError(error.message)
            setWeather(null)
            
        } finally{
            setLoading(false)
        }


    }

  return (
    <main>
<div className="w-full mb-24 grid grid-cols-3 place-content-center place-items-center ">
<div className=" grid  cols-span-2    ">
<input className=" w-full border-red-600 col-span-  bg-transparent text-white border-b border-charcoal/10 focus:border-charcoal py-4 pl-10 pr-4 text-lg font-light tracking-tight outline-none ring-0 focus:ring-0 transition-all placeholder:text-charcoal/20"
 placeholder="Search city..." type="text"
 onChange={handleInput} value={input} 

 />
 
</div>
<div className='border-red-700  '>
    <button className='border rounded-full px-4 bg-amber-600 ' onClick={handleSearch}>Search</button>
    {/* <p className='text-shadow-white text-2xl '> CITY: {input}</p> */}

    {loading && <p>Loading .....</p>}
    {error && <p> {error} </p>}
    
    
    
    
    </div>

</div>

{ weather && (
 <section  className="w-full max-w-4xl flex flex-col items-center text-center">
<div className="mb-2">
<span className="text-sm uppercase tracking-[0.3em] font-medium text-charcoal/40">{weather.name}</span>
</div>
<div className="flex items-center justify-center gap-8 mb-4">
<span className="material-symbols-outlined text-8xl thin-font">light_mode</span>
<h2 className="text-[10rem] leading-none thin-font tracking-tighter">{Math.round(weather.main.temp)}°C</h2>
</div>
<p className="text-2xl font-light tracking-widest uppercase mb-20 text-charcoal/60"> {weather.weather[0].description} </p>
<div className="w-full border-t border-charcoal/5 pt-16">
<div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-4">
<div className="flex flex-col items-center">
<span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-charcoal/40 mb-4">Humidity</span>
<span className="text-3xl font-light">65<span className="text-lg ml-0.5 text-charcoal/40"> {weather.main.humidity}%</span></span>
</div>
<div className="flex flex-col items-center">
<span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-charcoal/40 mb-4">Wind</span>
<span className="text-3xl font-light">12<span className="text-lg ml-1 text-charcoal/40">{weather.wind.speed}km/h</span></span>
</div>
<div className="flex flex-col items-center">
<span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-charcoal/40 mb-4">High</span>
<span className="text-3xl font-light">{weather.main.temp_max}<span className="text-lg ml-0.5 text-charcoal/40">°</span></span>
</div>
<div className="flex flex-col items-center">
<span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-charcoal/40 mb-4">Low</span>
<span className="text-3xl font-light">{weather.main.temp_min}<span className="text-lg ml-0.5 text-charcoal/40">°</span></span> 
</div> 
<div className="flex flex-col items-center">
<span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-charcoal/40 mb-4">Pressure</span>
<span className="text-3xl font-light">{weather.main.pressure}<span className="text-lg ml-0.5 text-charcoal/40">PA</span></span> 
</div>
 </div> 
 </div> 
 </section> 
)}


<footer className="mt-auto py-12 text-center">
<p className="text-[10px] uppercase tracking-[0.4em] text-charcoal/20 font-medium">{Date}</p>
</footer>
</main>
  ) 
}

export default Page