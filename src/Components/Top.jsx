import "./top.css";

const Top = ({ contentline }) => {
  return (
    <div className="headerimg mt-8 flex justify-center items-center text-[#0025cc] font-bold text-4xl">
      <h1>{contentline}</h1>
    </div>
  );
};

export default Top;
