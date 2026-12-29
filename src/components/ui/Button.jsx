function Button({type, text,onClick,className}) {
  return (
    <div>
      <button
        type={type}
        onClick={onClick}
        className={`${className} py-1 px-3 my-1 bg-blue-600 text-white rounded-2xl`}
      >
        {text}
      </button>
    </div>
  );
}

export default Button;
