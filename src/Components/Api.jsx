import React from 'react'
const Apikey="e708c0ec26dc2b6e4d93649ac970e49c"
const BaseKey =  "https://api.openweathermap.org/data/2.5/weather"

const Api = async (city)=>{
    try {
        const response = await fetch(`${BaseKey}?q=${city}&appid=${Apikey}&units=metric`)
        if (!response.ok){
            console.log(error)
        }
    const datas = await response.json()
    return datas

    } catch (error) {
        throw new Error("failed to fetch Data")
        
    }
}

export default Api