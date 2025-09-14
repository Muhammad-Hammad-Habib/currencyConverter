const SwapButton = (props) => {
  return (
    <>
      <button
        type="button"
        onClick={props.swapValue}
        className="btn btn-primary "
      >
        Swap
      </button>
    </>
  );
};
export default SwapButton;
