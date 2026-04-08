import "./general.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Input({
  label,
  type = "text",
  className = "",
  value,
  setValue,
  icon,
  inputAttributes = {},
}) {
  const handleInput = (event) => setValue(event.target.value);

  return (
    <div className={`input-container ${className}`}>
      <div className="input-wrapper">
        <div>
          {icon && <FontAwesomeIcon icon={icon} className="icon-input" />}
          {label && <label className="input-label">{label}</label>}
        </div>
        <input
          className="input"
          type={type}
          value={value}
          onChange={handleInput}
          {...inputAttributes}
        />
      </div>
    </div>
  );
}
