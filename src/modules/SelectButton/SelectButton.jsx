import "./SelectButton.scss";

const SelectButton = ({ showAlert, name }) => {
  return (
    <button className="SelectButton" onClick={() => showAlert(name)}>
      {name}
    </button>
  );
};

export default SelectButton;
