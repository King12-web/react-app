import { useFormik } from "formik";
import React from "react";
import * as yup from "yup";

const Formikk = () => {
  const formik = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      email: "",
      password: "",
    },

    onSubmit: async (values) => {
      console.log(values);
    },

    validationSchema: yup.object({
      firstname: yup
        .string()
        .min(3, "Minimum of three characters")
        .required("Firstname is required"),

      lastname: yup
        .string()
        .min(3, "Minimum of three characters")
        .required("Lastname is required"),

      email: yup
        .string()
        .email("Invalid email address")
        .required("Email is required"),

      password: yup
        .string()
        .required("Password is required")
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
          "Password must contain uppercase, lowercase, number, special character and at least 8 characters"
        ),
    }),
  });

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light py-5">

      <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5 w-100" style={{ maxWidth: "480px" }}>

        <div className="text-center mb-4">
          <h2 className="fw-bold text-dark">Create Account</h2>
          <p className="text-secondary">
            Fill in your details to get started
          </p>
        </div>

        <form onSubmit={formik.handleSubmit}>

          {/* Firstname */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Firstname</label>
            <input
              type="text"
              name="firstname"
              placeholder="Enter your firstname"
              className={`form-control form-control-lg ${
                formik.touched.firstname && formik.errors.firstname
                  ? "is-invalid"
                  : ""
              }`}
              value={formik.values.firstname}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.firstname && formik.errors.firstname && (
              <div className="invalid-feedback">
                {formik.errors.firstname}
              </div>
            )}
          </div>

          {/* Lastname */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Lastname</label>
            <input
              type="text"
              name="lastname"
              placeholder="Enter your lastname"
              className={`form-control form-control-lg ${
                formik.touched.lastname && formik.errors.lastname
                  ? "is-invalid"
                  : ""
              }`}
              value={formik.values.lastname}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.lastname && formik.errors.lastname && (
              <div className="invalid-feedback">
                {formik.errors.lastname}
              </div>
            )}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="example@email.com"
              className={`form-control form-control-lg ${
                formik.touched.email && formik.errors.email
                  ? "is-invalid"
                  : ""
              }`}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="invalid-feedback">
                {formik.errors.email}
              </div>
            )}
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a strong password"
              className={`form-control form-control-lg ${
                formik.touched.password && formik.errors.password
                  ? "is-invalid"
                  : ""
              }`}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.password && formik.errors.password && (
              <div className="invalid-feedback">
                {formik.errors.password}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary btn-lg w-100 fw-semibold rounded-3"
          >
            Create Account
          </button>

          <p className="text-center text-secondary mt-4 mb-0">
            Already have an account?{" "}
            <a href="#" className="text-primary text-decoration-none fw-semibold">
              Sign in
            </a>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Formikk;