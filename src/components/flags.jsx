import { useEffect } from "react"

const CountriesFlags = ({flags,setInfo,selected,setSelected})=>{
    useEffect(()=>{
        console.log(selected)
    },[selected])
    const showInfo = (e)=>{
        setInfo(prev=>!prev)
        const countryName = e.target.dataset.countryName
        console.log(countryName)
        const findCountry = flags.find(e=>e.name === countryName)
        setSelected(findCountry)
    }
    return (
  <div style={{display:'grid',gridTemplateColumns:'repeat(4,350px)',alignItems:'center',justifyContent:'center',gap:'1rem'}}>
    {flags.map((e, index) => {
      return (
        <div className='flag' key={index}>
          <img
            width={'300px'}
            data-country-name={e.name}
            onClick={showInfo}
            src={e.flag}
            alt=""
          />
          <div className='info-box'>
            <p>{e.name}</p>
            <div style={{listStyle:'none'}}>
              <li>Population: {e.population}</li>
              <li>Capital: {e.capital}</li>
              <li>Region: {e.region}</li>
            </div>
          </div>
        </div>
      );
    })}
  </div>
);
}
export default CountriesFlags