import axios from "axios";
import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import FormField from "../components/FormField";
import { signIn } from "../redux/usersSlice";
import { saveToken } from "../utils/session";
import { loginSchema } from "../utils/validation";

const Login = () => {
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    onSubmit: async (values, { setStatus }) => {
      setStatus(undefined);
      try {
        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/login`, {
          email: values.email.trim(),
          password: values.password,
        });
        saveToken(response.data.data.token);
        dispatch(signIn(response.data.data));
      } catch (error) {
        console.log(error);
        setStatus(
          error.response?.data?.message ?? "Cannot reach the server. Please try again."
        );
      }
    },

    validationSchema: loginSchema,
  });

  return (
    <AuthCard title="Welcome Back" subtitle="Sign in to manage your users">
      <form onSubmit={formik.handleSubmit} noValidate>
        {formik.status && (
          <div className="border border-2 border-dark rounded-3 fw-semibold p-3 mb-3" role="alert">
            {formik.status}
          </div>
        )}

        <FormField
          formik={formik}
          name="email"
          label="Email Address"
          type="email"
          placeholder="example@email.com"
          autoComplete="email"
        />
        <FormField
          formik={formik}
          name="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
        />

        <button
          type="submit"
          className="btn btn-primary btn-lg w-100 fw-semibold rounded-3 mt-2"
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? "Signing In..." : "Sign In"}
        </button>

        <p className="text-center text-secondary mt-4 mb-0">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="text-primary fw-semibold">
            Create one
          </Link>
        </p>
      </form>
    </AuthCard>
  );
};

export default Login;
