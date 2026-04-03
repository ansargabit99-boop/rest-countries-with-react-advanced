const CountryCard = ({selected,setInfo,setSelected,flags}) => {
    const goBack = ()=>{
        setInfo(prev=>!prev)
    }
    const changeInfo =(es)=>{
        const target = es.target
        const countryCode = target.dataset.countryCode
        console.log(countryCode)
        const filtered = flags.find(e=>e.alpha3Code === countryCode)
        console.log(filtered)
        setSelected(filtered)
    }
  return (
    
    <div className="country-card">
      <button onClick={goBack}>BACK</button>
      {/* Flag */}
      <div className="flag-selected">
         <img src={selected.flag} alt="" />
      </div>
      {/* Info */}
      <div className="info">
        <h2>{selected.name}</h2>

        <p><strong>Native Name:</strong>{selected.nativeName}</p>
        <p><strong>Population:</strong>{selected.population}</p>
        <p><strong>Region:</strong>{selected.population}</p>
        <p><strong>Sub Region:</strong>{selected.subregion}</p>
        {selected.capital ?   <p><strong>Capital:</strong> Brussels</p> : ''}

        <p><strong>Top Level Domain:</strong> .be</p>
        {selected.currencies.code ?  <p><strong>Currencies:</strong>{selected.currencies.code}</p> : ''}
        {selected.languages ? <p><strong>Languages:</strong> {selected.languages.map((e)=>e.name)}</p> : ''}
        <div className="borders">
          <strong>Border Countries:</strong>
          <div className="buttons">
            {selected.borders ? selected.borders.map(e=><button onClick={changeInfo} data-country-code={e}>{e}</button>) : ''}
          </div>
        </div>
      </div>

    </div>
  );
};

export default CountryCard;