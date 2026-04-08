import "./general.css";

export default function SelectInput({
  label,
  options = [],
  className = "",
  value,
  setValue,
}) {
  const handleInput = (event) => setValue(event.target.value);

  return (
    <div className={`select-container ${className}`}>
      {label && <label className="select-label">{label}</label>}
      <div className="select-wrapped">
        <select className="selector" value={value} onChange={handleInput}>
          {options.map((option, index) => {
            if (typeof option === "string") {
              return (
                <option value={option} key={`${option}-${index}`}>
                  {option}
                </option>
              );
            }

            return (
              <option
                value={option.value}
                key={`${option.value}-${index}`}
                disabled={Boolean(option.disabled)}
              >
                {option.label}
              </option>
            );
          })}
        </select>
      </div>
    </div>
  );
}
