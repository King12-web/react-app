import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import FormField from "../components/FormField";
import PhotoField from "../components/PhotoField";
import { signIn } from "../redux/usersSlice";
import { userSchema } from "../utils/validation";
import axios from "axios";
import * as yup from "yup";
import { jwtDecode } from "jwt-decode";
import Cookies from "universal-cookie";

const Register = () => {
  const cookies = new Cookies();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.list);

  const formik = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      photo: "",
    },

    onSubmit: async (values) => {
      console.log(values);
      let body = { firstname: values.firstname, lastname: values.lastname, email: values.email, password: values.password, photo: values.photo };
            try{
                let response = await axios.post(`${import.meta.env.VITE_BASE_URL}/register`, body)
                console.log(response);
                if(response.status==201){
                    alert("Account created successfully")
                    const token = response.data.data.token
                    const tokenInfo = await jwtDecode(token)

                    cookies.set("token", token, {path:"/", expires:new Date(tokenInfo.exp*1000)} )
                    // Sign the new user in (without the password hash the API sends back)
                    const { firstname, lastname, email } = response.data.data
                    dispatch(signIn({ firstname, lastname, email, token }))
                    navigate('/makerequest')
                }
            } catch(error){
                console.log(error);
                alert("Error creating userr!")
                
            }
    },

    // The API can't create an account without a photo
    validationSchema: userSchema({
      takenEmails: users.map((user) => user.email),
    }).shape({
      photo: yup.string().required("Profile photo is required"),
    }),
  });



  return (
    <AuthCard title="Create Account" subtitle="Fill in your details to get started">
      <form onSubmit={formik.handleSubmit} noValidate>
        <PhotoField formik={formik} name="photo" label="Profile Photo" />
        <FormField
          formik={formik}
          name="firstname"
          label="Firstname"
          placeholder="Enter your firstname"
          autoComplete="given-name"
        />
        <FormField
          formik={formik}
          name="lastname"
          label="Lastname"
          placeholder="Enter your lastname"
          autoComplete="family-name"
        />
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
          placeholder="Create a strong password"
          autoComplete="new-password"
        />

        <button
          type="submit"
          className="btn btn-primary btn-lg w-100 fw-semibold rounded-3 mt-2"
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? "Creating Account..." : "Create Account"}
        </button>

        <p className="text-center text-secondary mt-4 mb-0">
          Already have an account?{" "}
          <Link to="/login" className="text-primary fw-semibold">
            Sign in
          </Link>
        </p>
      </form>
    </AuthCard>
  );
};

export default Register;
