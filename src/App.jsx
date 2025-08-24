import { useState } from 'react'

export default function App(){
  const [city, setCity] = useState('')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function fetchWeather(){
    if(!city.trim()) return
    setLoading(true); setError(''); setData(null)
    try{
      const key = import.meta.env.VITE_OPENWEATHER_KEY || 'YOUR_API_KEY'
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${key}&units=metric`)
      const json = await res.json()
      if(json.cod !== 200) throw new Error(json.message || 'Not found')
      setData(json)
    }catch(e){
      setError(e.message)
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <header style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16}}>
        <h1 style={{fontSize:28, fontWeight:800}}>Weather</h1>
        <span className="pill">React + Vite</span>
      </header>

      <div className="card">
        <div style={{display:'flex', gap:8}}>
          <input className="input" value={city} onChange={e=>setCity(e.target.value)} placeholder="Enter city (e.g., Jakarta)" />
          <button className="btn" onClick={fetchWeather}>{loading ? 'Loading...' : 'Search'}</button>
        </div>
        {error && <p style={{color:'#f43f5e', marginTop:12}}>{error}</p>}
        {data && (
          <div style={{marginTop:16}}>
            <h2 style={{fontSize:22, fontWeight:700}}>{data.name}</h2>
            <p className="muted" style={{margin:'6px 0'}}>{data.weather[0].description}</p>
            <p style={{fontSize:42, fontWeight:800}}>{Math.round(data.main.temp)}°C</p>
            <div style={{display:'flex', gap:16, marginTop:8}}>
              <span className="pill">Humidity: {data.main.humidity}%</span>
              <span className="pill">Wind: {Math.round(data.wind.speed)} m/s</span>
            </div>
          </div>
        )}
      </div>

      <p className="muted" style={{marginTop:16}}>Tip: add your OpenWeather key in <code>.env.local</code> → <code>VITE_OPENWEATHER_KEY=xxxx</code></p>
    </div>
  )
}
