import { useEffect, useState } from "react";
import CurrencyInputField from "./currencyInputField";
import SwapButton from "./swapButton";
import useCurrencyInfo from "../customhook/useCurrencyInfo";

const CurrencyConverter = () => {
  const [currencyFrom, setCurrencyFrom] = useState("usd");
  const [currencyTo, setCurrencyTo] = useState("pkr");
  const currencyOption = useCurrencyInfo(currencyFrom);
  const [currencyList, setCurrencyList] = useState([]);
  const [currencyValue, setCurrencyValue] = useState(0);
  const [convertAmount, setConvertAmount] = useState(0);
  useEffect(() => {
    setCurrencyList(Object.keys(currencyOption));
  }, [currencyOption]);

  useEffect(() => {
    if (currencyValue && currencyOption[currencyTo]) {
      setConvertAmount(currencyValue * currencyOption[currencyTo]);
    }
  }, [currencyOption, currencyTo, currencyFrom, currencyValue]);

  const swapValue = () => {
    const oldFrom = currencyFrom;
    const oldTo = currencyTo;
    const oldCurrencyValue = currencyValue;
    setCurrencyFrom(oldTo);
    setCurrencyTo(oldFrom);
    setCurrencyValue(oldCurrencyValue);
  };

  return (
    <>
      <div
        className="container-fluid vh-100 d-flex justify-content-center align-items-center"
        style={{ backgroundColor: "#EF7722" }}
      >
        <div
          className="w-50  text-primary rounded-2t"
          style={{ backgroundColor: "#FAA533", border: "1px solid #EBEBEB" }}
        >
          <div className="row ">
            <div className="col-12 ">
              <CurrencyInputField
                placeHolder="FROM"
                currencyList={currencyList}
                selectedCurrency={currencyFrom}
                currencyValue={currencyValue}
                onCurrencyValue={setCurrencyValue}
                setCurrencyChange={setCurrencyFrom}
              />
            </div>
            <div className="col-12 d-flex justify-content-center">
              <SwapButton swapValue={swapValue} />
            </div>
            <div className="col-12 ">
              <CurrencyInputField
                placeHolder="TO"
                currencyList={currencyList}
                selectedCurrency={currencyTo}
                currencyValue={convertAmount}
                setCurrencyChange={setCurrencyTo}
                disabled="disabled"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CurrencyConverter;
