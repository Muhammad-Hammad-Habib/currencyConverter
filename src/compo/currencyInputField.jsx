const CurrencyInputField = () => {
  return (
    <>
      <div class="input-group w-auto input-group-lg m-2">
        <input
          type="text"
          class="form-control"
          aria-label="Sizing example input"
          aria-describedby="inputGroup-sizing-lg"
        />
        <span class="input-group-text" id="inputGroup-sizing-lg">
          <div class="input-group mb-3">
            <select class="form-select" id="inputGroupSelect01">
              <option selected>Choose...</option>
              <option value="1">One</option>
              <option value="2">Two</option>
              <option value="3">Three</option>
            </select>
          </div>
        </span>
      </div>
    </>
  );
};

export default CurrencyInputField;
