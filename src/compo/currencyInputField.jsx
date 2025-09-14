import useCurrencyInfo from "../customhook/useCurrencyInfo";

const CurrencyInputField = (props) => {
  const {
    placeHolder,
    currencyList,
    selectedCurrency,
    onCurrencyValue,
    currencyValue,
    setCurrencyChange,
    disabled,
  } = props;

  return (
    <>
      <div className="input-group w-auto input-group-lg m-2">
        <span className="input-group-text " style={{ width: "90px" }}>
          {placeHolder}
        </span>
        <input
          type="number"
          className="form-control"
          aria-label="Sizing example input"
          aria-describedby="inputGroup-sizing-lg"
          value={currencyValue}
          onChange={(e) => {
            let tempNum = Number(e.target.value);
            onCurrencyValue?.(tempNum);
          }}
          disabled={disabled}
        />
        <span className="input-group-text" id="inputGroup-sizing-lg">
          <div className="input-group ">
            <select
              className="form-select"
              id="inputGroupSelect01"
              value={selectedCurrency}
              onChange={(e) => {
                setCurrencyChange(e.target.value);
              }}
            >
              {currencyList.map((val, key) => {
                return (
                  <option
                    key={key}
                    value={val}
                    defaultValue={val == selectedCurrency ? val : ""}
                  >
                    {val}
                  </option>
                );
              })}
            </select>
          </div>
        </span>
      </div>
    </>
  );
};

export default CurrencyInputField;
