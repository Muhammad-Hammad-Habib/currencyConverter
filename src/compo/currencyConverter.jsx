import CurrencyInputField from "./currencyInputField";

const CurrencyConverter = () => {
  return (
    <>
      <div
        className="container-fluid vh-100 d-flex justify-content-center align-items-center"
        style={{ backgroundColor: "#EF7722" }}
      >
        <div
          className=" w-50 h-50 text-primary rounded-2t"
          style={{ backgroundColor: "#FAA533", border: "1px solid #EBEBEB" }}
        >
          <CurrencyInputField />
        </div>
      </div>
    </>
  );
};

export default CurrencyConverter;
