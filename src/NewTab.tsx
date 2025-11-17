import React, { useEffect, useState, type JSX } from 'react'
import { pickDaily } from './utils/dailySeed'

type Weather = {
    temp?: number
    description?: string
    city?: string
}

type BackgroundPick = {
    type: 'image' | 'gradient'
    src: string
    credit?: string
}

const MANTRAS = [
    "Breathe. Return to the present.",
    "One step at a time.",
    "I create my calm.",
    "Focus on what matters."
]

const QUOTES = [
    "The quieter you become the more you can hear. — Ram Dass",
    "Simplicity is the ultimate sophistication. — Leonardo da Vinci",
    "Almost everything will work again if you unplug it for a few minutes...including you. — Anne Lamott"
]

export default function NewTab(): JSX.Element {
    const [bg, setBg] = useState<string | null>(null)
    const [isImage, setIsImage] = useState<boolean>(false)
    const [mantra, setMantra] = useState('')
    const [quote, setQuote] = useState('')
    const [weather, setWeather] = useState<Weather | null>(null)
    const [loadingWeather, setLoadingWeather] = useState(false)

    useEffect(() => {
        // daily picks
        async function loadAssets() {
            // load backgrounds list from public file
            try {

                const r = await fetch('/backgrounds.json')
                const arr = (await r.json()) as BackgroundPick[]
                const pick = pickDaily<BackgroundPick>(arr)
                if (pick.type === 'image') {
                    setBg(pick.src)
                    setIsImage(true)
                } else {
                    setBg(pick.src)
                    setIsImage(false)
                }
            } catch (e) {
                // fallback gradient
                setBg('linear-gradient(120deg,#89f7fe 0%, #66a6ff 100%)')
                setIsImage(false)
            }

            setMantra(pickDaily(MANTRAS))
            setQuote(pickDaily(QUOTES))
        }
        loadAssets()
    }, [])

    useEffect(() => {
        // fetch local weather
        setLoadingWeather(true)
        // try geolocation first
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude)
                },
                async () => {
                    // fallback to IP-based
                    const loc = await fetch('https://ip-api.com/json/')
                    const js = await loc.json()
                    if (js && js.lat && js.lon) fetchWeatherByCoords(js.lat, js.lon)
                    else setLoadingWeather(false)
                },
                { timeout: 8000 }
            )
        } else {
            setLoadingWeather(false)
        }

        async function fetchWeatherByCoords(lat: number, lon: number) {
            try {
                // Use OpenWeatherMap. Put your key in VITE_WEATHER_API_KEY in .env
                const key = import.meta.env.VITE_WEATHER_API_KEY
                if (!key) {
                    // cannot fetch without key — leave as null
                    setLoadingWeather(false)
                    return
                }
                const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${key}`
                const res = await fetch(url)
                const data = await res.json()
                if (data) {
                    setWeather({ temp: Math.round(data.main.temp), description: data.weather?.[0]?.description, city: data.name })
                }
            } catch (e) {
                // ignore errors
            } finally {
                setLoadingWeather(false)
            }
        }
    }, [])

    const bgStyle: React.CSSProperties = isImage && bg ? { backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'center' } : { background: bg || 'linear-gradient(120deg,#89f7fe 0%, #66a6ff 100%)' }

    return (
        <div className="container" style={bgStyle}>
            <div className="overlay">
                <header className="topbar">
                    <div className="logo">CalmTab</div>
                    <div className="weather">
                        {loadingWeather ? (
                            <span>Loading weather…</span>
                        ) : weather ? (
                            <span>{weather.city} • {weather.temp}°C • {weather.description}</span>
                        ) : (
                            <span>Weather unavailable</span>
                        )}
                    </div>
                </header>

                <main className="center">
                    <h1 className="mantra">{mantra}</h1>
                    <p className="quote">{quote}</p>
                    <div className="actions">
                        <button onClick={() => { navigator.clipboard.writeText(mantra) }}>Copy Mantra</button>
                        <button onClick={() => location.reload()}>Refresh (new day check)</button>
                    </div>
                </main>

                <footer className="footer">Tip: Set a timer for a short focus session ✨</footer>
            </div>
        </div>
    )
}
