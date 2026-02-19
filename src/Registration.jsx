import React from "react";
import "./Registration.css";
import { useFormik } from "formik";
import { signUpSchema } from "./schemas";

const initialValues = {
  name: "",
  email: "",
  password: "",
  confirm_password: "",
};

export default function Registration() {
  const { values, errors, touched, handleChange, handleSubmit,handleBlur } = useFormik({
    initialValues,
    validationSchema: signUpSchema,
     validateOnChange: true,
       validateOnBlur: true,
    onSubmit: (values , action) => {
      console.log("Form Values 👉", values);
      action.resetForm();
    },
  });

  return (
    <div className="reg-container">
      <form className="reg-box" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        {/* Name */}
        <div className="input-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={values.name}
            onChange={handleChange}
              onBlur={handleBlur}
            className={errors.name}
          />
          {errors.name && touched.name ? (<span className="error-text">{errors.name}</span>) : null}
        </div>

        {/* Email */}
        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={values.email}
            onChange={handleChange}
             onBlur={handleBlur}
            className={errors.email }
          />
          {errors.email && touched.email ? (<span className="error-text">{errors.email}</span>) : null}
        </div>

        {/* Password */}
        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create password"
            value={values.password}
            onChange={handleChange}
             onBlur={handleBlur}
            className={errors.password }
          />
       {errors.password && touched.password ? (<span className="error-text">{errors.password}</span>) : null}
          
        </div>

        {/* Confirm Password */}
        <div className="input-group">
          <label>Confirm Password</label>
          <input
            type="password"
            name="confirm_password"
            placeholder="Confirm password"
            value={values.confirm_password}
            onChange={handleChange}
             onBlur={handleBlur}
            className={errors.confirm_password }
          />
          {errors.confirm_password && touched.confirm_password ? (<span className="error-text">{errors.confirm_password}</span>) : null}
        </div>

        <button type="submit" className="reg-btn">
          Register
        </button>

        <p className="login-text">
          Already registered? <span>Login</span>
        </p>
      </form>
    </div>
  );
}
