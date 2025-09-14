import { useEffect, useState } from "react"
const useCurrencyInfo = (currencyType) => {
    const [data, setData ] = useState({})
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currencyType}.json`)
            .then((data) => data.json())
            .then((data) => setData(data[currencyType]))
    }, [currencyType])
    return data
}
export default useCurrencyInfo