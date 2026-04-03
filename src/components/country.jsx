import React, { useEffect, useState } from 'react'
import CountriesFlags from './flags'
import CountryCard from './countryInfo'
const Flags = ({flags,info,setInfo,selected,setSelected,addShow,setAddShow,data,setData}) => {
  const [name,setName] = useState('')
  const [capital,setCapital] = useState('')
  const [popul,setPopul] = useState('')
  const [region,setRegion] = useState('')
  useEffect(()=>{
    console.log(selected)
  },[selected])
  const addToTheCountry = ()=>{
    setData(prev=>[...prev,{
      name:name,
      capital:capital,
      population:popul,
      region:region
    }])
    setName('')
    setCapital('')
    setPopul('')
    setRegion('')
  }
  const getInputValue = (e)=>{
    const target = e.target
    if(target.className === 'name') {
      setName(target.value)
    }
    if(target.className === 'capital') {
      setCapital(target.value)
    }
    if(target.className === 'popul') {
      setPopul(target.value)
    }
    if(target.className === 'region') {
      setRegion(target.value)
    }
  }
  return (
    <>
    <div style={addShow ? {display:'flex',alignItems:'center',justifyContent:'center',gap:'1rem'} : {display:'none'}}>
      <input value={name} className='name' onChange={getInputValue} type="text" placeholder='type the name'/>
      <input value={capital} className='capital' onChange={getInputValue} type="text" placeholder='type the capital' />
      <input value={popul} className='popul' onChange={getInputValue} type="number" placeholder='type the population' />
      <input value={region} className='region' onChange={getInputValue} type="text" placeholder='type the region'/>
      <button onClick={addToTheCountry}>Add</button>
    </div>
    {info ? <CountryCard selected={selected} setInfo={setInfo} setSelected={setSelected} flags={flags}/> : <CountriesFlags flags={flags} setInfo={setInfo} selected={selected} setSelected={setSelected}/>}
    </>
  )
}

export default Flags
