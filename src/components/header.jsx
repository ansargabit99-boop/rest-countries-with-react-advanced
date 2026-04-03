import { useState } from "react"

const Header = ({search,setSearch,themes,region,setAddShow}) => {
  const basicFlex = {display:'flex',alignItems:'center',justifyContent:'space-around'}
  const theme = themes.theme
  const setTheme = themes.setTheme
  const regions = region.region
  const setRegion = region.setRegion
  const showAdd = ()=>{
    setAddShow(prev=>!prev)
  }
  return (
    <div>
        <div style={basicFlex}>
            <h1>Where in the coutry</h1>
            <p onClick={()=>{
              if(theme === true) {
                setTheme(false)
              } else {
              setTheme(true)
              }
              }}>{theme ? 'dark mode' : 'light mode'}</p>
        </div>
        <br />
        <div style={{display:'flex',justifyContent:'space-around',alignItems:'center',}}>
            <input value={search} onChange={e=>setSearch((e.target.value).toLowerCase())} type="text" />
            <select onChange={e=>setRegion(e.target.value)} id="">
                <option>select the coutry</option>
                <option>Americas</option>
                <option>Europa</option>
                <option>Asia</option>
                <option>Oceania</option>
                <option>Africa</option>
            </select>
            <button onClick={showAdd}>Add </button>
        </div>
        <br />
    </div>
  )
}

export default Header
