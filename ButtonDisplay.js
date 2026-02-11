function ButtonDisplay(props) {
  return (
    <>
    <button style={{ backgroundColor: props.bgColor, color: props.textColor}}>
    {props.text}
    </button>
    </>
  );
}

export default ButtonDisplay;
