import { useEffect, useState } from "react";
import Loading from "../components/Loading";
import {Link} from 'react-router-dom';

function CountryList() {

    const [countryData, setCountryData] = useState([]);
    const [isLoad, setIsLoad] = useState(true)

    useEffect(() => {
        fetch("https://restcountries.com/v3.1/all?fields=name,flags")
            .then((res) => res.json())
            .then((data) => {
                console.log(data);
                setCountryData(data);

            }).finally(() => {
                setIsLoad(false)
            } )
    }, []);

   
  if(isLoad){
        return <Loading />
    }


    return (
        <div className="p-2 m-2">
            <h1 className="text-3xl font-bold mb-4 text-center">Countries</h1>
            <div className="card-container grid  gap-4 lg:grid-cols-4 grid-cols-3 mt-2 text-center">
                {countryData.map((country) => {
                    return (
                        <Link to={`/country/${country.name.common}`} className="card p-4 border rounded-lg shadow-md ">
                            <img className="w-full h-32 object-contain" src={country.flags.svg} alt="flag" />
                            <h2>{country.name.common}</h2>
                        </Link>

                    )
                })};
            </div>
        </div>
    )
}

export default CountryList