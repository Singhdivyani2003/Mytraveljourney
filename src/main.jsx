import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Entery  from './Entry.jsx'

createRoot(document.getElementById('root')).render(
<>
    <App />
    <Entery
    img ="/mountfuji.jpg"
    name="JAPAN"
    title="Mount Fuji"
    date="Jan , 2021 - 24 Jan , 2021"
    info="Mount fuji is the tallest mountain in Japan , standing at 3,776 meters (12,380 feet)
        .Mountain fuji is single most tourist site in Japan."
    />
    <Entery
    img ="/Oopera.png"
    name="AUSTRALIA"
    title="Sydney Opera House"
    date="27 May , 2021 - 8 Jun , 2021"
    info="The Sydney Opera House is amulti-venue performing arts centre and one of the world's
    famous buildings , located on Bennelong Point in Sydney Harbour , Australia."
    />
    <Entery
    img ="/geiran.png"
    name="NORWAY"
    title="Geirangerfjorden"
    date="23 August , 2021 - 23 Sept , 2021"
    info="This is UNESCO Woeld Heritage site that wows visitors with its precipitous 
    cliffs , majestic waterfalls and greenery."
    />
</>
)
