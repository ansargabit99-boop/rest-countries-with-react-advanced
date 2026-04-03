import { useEffect, useState } from "react";
import Flags from "./components/country";
import Header from "./components/header";
import axios from "axios";
const App = ()=>{
  const [theme,setTheme] = useState(false)
  const [data,setData] = useState([])
  const [search,setSearch] = useState('')
  const [region,setRegion] = useState('')
  const [info,setInfo] = useState(false)
  const [selected,setSelected] = useState({})
  const [addShow,setAddShow] = useState(false)
  const filteredData = data
  .filter(e=>e.name.toLowerCase().includes(search))
  .filter(e=> region === '' || e.region.toLowerCase() === region.toLowerCase())
  useEffect(()=>{
    axios.get('/data.json').then((e)=>{
      setData(e.data)
      console.log(e.data)
    })
  },[])
return <div className={theme ? 'dark-mode' : ''}>
  <Header search={search} region={{region,setRegion}} setAddShow={setAddShow} setSearch={setSearch} themes={{theme,setTheme}}/>
  <Flags flags={filteredData} data={data} setData={setData} addShow={addShow} setAddShow={setAddShow} info={info} setInfo={setInfo} selected={selected} setSelected={setSelected}/>
</div>
}
export default App;