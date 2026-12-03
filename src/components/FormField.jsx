import { useId } from "react";

// One labelled input wired to formik, styled like the fields in pages/Formikk.jsx
const FormField = ({ formik, name, label, ...inputProps }) => {
  const id = useId();
  const error = formik.touched[name] && formik.errors[name];

  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label fw-semibold">
        {label}
      </label>
      <input
        id={id}
        className={`form-control form-control-lg ${error ? "is-invalid" : ""}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...formik.getFieldProps(name)}
        {...inputProps}
      />
      {error && (
        <div id={`${id}-error`} className="invalid-feedback">
          {error}
        </div>
      )}
    </div>
  );
};

export default FormField;
