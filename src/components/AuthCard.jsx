// The centred card layout from pages/Formikk.jsx, shared by Register and Login
const AuthCard = ({ title, subtitle, children }) => {
  return (
    <div className="container-fluid flex-grow-1 d-flex justify-content-center align-items-center bg-light py-5">
      <div
        className="card border-0 shadow-lg rounded-4 p-4 p-md-5 w-100"
        style={{ maxWidth: "480px" }}
      >
        <div className="text-center mb-4">
          <h1 className="h2 fw-bold text-dark">{title}</h1>
          <p className="text-secondary">{subtitle}</p>
        </div>

        {children}
      </div>
    </div>
  );
};

export default AuthCard;
