import { BiCartDownload } from "react-icons/bi";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import { Button } from "./Starting";

function SignUp() {
  function handleSignup(values) {
    console.log("Signup:", values);
  }

  const schema = Yup.object().shape({
    fullName: Yup.string().min(3).required(),
    userName: Yup.string().min(3).required(),
    email: Yup.string().email().required(),
    passWord: Yup.string().min(6).required(),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("passWord")], "Passwords must match")
      .required(),
  });

  const { handleSubmit, handleChange, values, errors, touched, handleBlur } =
    useFormik({
      initialValues: {
        fullName: "",
        userName: "",
        email: "",
        passWord: "",
        confirmPassword: "",
      },
      validationSchema: schema,
      onSubmit: handleSignup,
    });

  return (
    <div className="w-full min-h-screen bg-backgrey flex justify-center items-center py-10">
      <form
        onSubmit={handleSubmit}
        className="w-[90%] max-w-[450px] bg-purple-700 text-white p-6 rounded-3xl flex flex-col gap-4 shadow-lg"
      >
        <BiCartDownload className="text-white text-7xl mx-auto" />

        {/* Full Name */}
        <div>
          <input
            name="fullName"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Full Name"
            className="w-full h-11 px-3 border border-white bg-transparent rounded-md text-white placeholder-white/70 outline-none"
          />
          {touched.fullName && errors.fullName && (
            <p className="text-sm text-red-300">{errors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Email"
            className="w-full h-11 px-3 border border-white bg-transparent rounded-md text-white placeholder-white/70 outline-none"
          />
          {touched.email && errors.email && (
            <p className="text-sm text-red-300">{errors.email}</p>
          )}
        </div>

        {/* Username */}
        <div>
          <input
            name="userName"
            value={values.userName}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Username"
            className="w-full h-11 px-3 border border-white bg-transparent rounded-md text-white placeholder-white/70 outline-none"
          />
          {touched.userName && errors.userName && (
            <p className="text-sm text-red-300">{errors.userName}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <input
            name="passWord"
            type="password"
            value={values.passWord}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Password"
            className="w-full h-11 px-3 border border-white bg-transparent rounded-md text-white placeholder-white/70 outline-none"
          />
          {touched.passWord && errors.passWord && (
            <p className="text-sm text-red-300">{errors.passWord}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <input
            name="confirmPassword"
            type="password"
            value={values.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Confirm Password"
            className="w-full h-11 px-3 border border-white bg-transparent rounded-md text-white placeholder-white/70 outline-none"
          />
          {touched.confirmPassword && errors.confirmPassword && (
            <p className="text-sm text-red-300">{errors.confirmPassword}</p>
          )}
        </div>

        <Button type="submit" className="text-purple-700">
          Sign Up
        </Button>

        <p className="text-sm text-gray-200 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-white underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default SignUp;
