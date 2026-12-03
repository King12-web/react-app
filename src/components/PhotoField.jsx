import { useId, useState } from "react";
import { shrinkImage } from "../utils/image";

// Image picker with a preview. The formik value is the image as a data URL.
const PhotoField = ({ formik, name, label }) => {
  const id = useId();
  const [readError, setReadError] = useState("");
  const preview = formik.values[name];
  const error = readError || (formik.touched[name] && formik.errors[name]);

  const handleChange = async (event) => {
    const file = event.target.files[0];
    setReadError("");

    if (!file) {
      formik.setFieldValue(name, "");
      return;
    }

    try {
      formik.setFieldValue(name, await shrinkImage(file));
    } catch (error) {
      console.log(error);
      formik.setFieldValue(name, "");
      setReadError("Could not read that file. Choose a JPG or PNG image.");
    }
  };

  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label fw-semibold">
        {label}
      </label>
      <div className="d-flex align-items-center gap-3">
        {preview ? (
          <img src={preview} alt="Selected profile preview" className="photo-preview" />
        ) : (
          <span className="photo-preview" aria-hidden="true" />
        )}
        <div className="flex-grow-1 overflow-hidden">
          <input
            id={id}
            type="file"
            accept="image/*"
            className={`form-control ${error ? "is-invalid" : ""}`}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            onChange={handleChange}
          />
          {error && (
            <div id={`${id}-error`} className="invalid-feedback">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhotoField;
