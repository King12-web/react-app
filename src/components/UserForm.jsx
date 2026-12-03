import { useFormik } from "formik";
import { useSelector } from "react-redux";
import { userSchema } from "../utils/validation";
import FormField from "./FormField";

// Used for both adding and editing. When editing, a blank password keeps the old one.
const UserForm = ({ user, submitLabel, onSubmit, onCancel }) => {
  const users = useSelector((state) => state.users.list);

  const formik = useFormik({
    initialValues: {
      firstname: user?.firstname ?? "",
      lastname: user?.lastname ?? "",
      email: user?.email ?? "",
      password: "",
    },
    onSubmit,
    validationSchema: userSchema({
      takenEmails: users
        .filter((item) => item.id !== user?.id)
        .map((item) => item.email),
      passwordRequired: !user,
    }),
  });

  return (
    <form onSubmit={formik.handleSubmit} noValidate>
      <div className="row gx-3">
        <div className="col-sm-6">
          <FormField formik={formik} name="firstname" label="Firstname" placeholder="Firstname" />
        </div>
        <div className="col-sm-6">
          <FormField formik={formik} name="lastname" label="Lastname" placeholder="Lastname" />
        </div>
      </div>
      <FormField
        formik={formik}
        name="email"
        label="Email Address"
        type="email"
        placeholder="example@email.com"
        autoComplete="off"
      />
      <FormField
        formik={formik}
        name="password"
        label={user ? "New Password" : "Password"}
        type="password"
        placeholder={user ? "Leave blank to keep current" : "Create a strong password"}
        autoComplete="new-password"
      />

      <div className="d-flex justify-content-end gap-2 mt-4">
        <button
          type="button"
          className="btn btn-outline-dark fw-semibold rounded-3"
          // Stops a blur error from moving this button before the click lands
          onMouseDown={(event) => event.preventDefault()}
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary fw-semibold rounded-3"
          disabled={formik.isSubmitting}
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
};

export default UserForm;
