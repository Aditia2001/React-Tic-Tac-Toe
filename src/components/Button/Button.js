const Button = ({ children, active, onClick }) => {
  return (
    <button className="button" data-active={active} onClick={onClick}>
      {" "}
      {children}
    </button>
  );
};

export default Button;
