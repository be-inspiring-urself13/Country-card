import { useEffect } from "react"
import { useState } from "react";
import { useParams } from "react-router-dom";
import Loading from "../components/Loading";

function CountryDetails() {

    const [countryData, setCountryData] = useState({});
    const [isLoad, setIsLoad] = useState(true);
    const {name} = useParams();

    useEffect(() => {
        fetch(`https://restcountries.com/v3.1/name/${name}`)
            .then((res) => res.json())
            .then((data) => {
                console.log(data);
                setCountryData(data[0]);

            }).finally(() => {
                setIsLoad(false)
            })
    }, [name]);

     if(isLoad){
        return <Loading />
    }


    return (
        <div className="text-center">
            <h2 className="mt-4 p-2 text-3xl">{countryData?.name?.common}</h2>
            <img className="w-full h-32 object-contain mb-4" src={countryData?.flags?.svg} alt="flags" />
            <p className="mb-1"><b>Capital:</b> {countryData?.capital?.[0]}</p>
            <p className="mb-1"><b>Region:</b> {countryData?.region}</p>
            <p><b>Population:</b> {countryData?.population}</p>
            
        </div>
    )
}

export default CountryDetails