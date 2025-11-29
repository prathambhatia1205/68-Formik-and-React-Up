import { CiUser, CiLock } from "react-icons/ci";
import { BiCartDownload } from "react-icons/bi";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";

function Login() {
  function handleLogin(values) {
    console.log("Login:", values);
  }

  const schema = Yup.object().shape({
    username: Yup.string().min(3).required(),
    password: Yup.string().min(3).required(),
  });

  const { handleSubmit, handleChange, values, errors, touched, handleBlur } =
    useFormik({
      initialValues: {
        username: "",
        password: "",
      },
      validationSchema: schema,
      onSubmit: handleLogin,
    });

  return (
    <div className="h-auto w-full bg-backgrey flex items-center justify-center py-10 flex-grow">
      <form
        onSubmit={handleSubmit}
        className="min-h-[80vh] min-w-[80vw] bg-purple-700 bg-cover flex flex-col items-center py-4 gap-4 rounded-3xl justify-around"
      >
        <BiCartDownload className="text-white text-9xl" />

        <div className="flex flex-col gap-4">
          {/* USERNAME */}
          <div>
            <div className="flex items-center border-white border rounded-md h-10 w-60 sm:w-72 pl-2">
              <CiUser className="text-white text-3xl" />
              <input
                name="username"
                value={values.username}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Username"
                className="pl-3 w-full outline-0 bg-transparent text-white placeholder-white/70"
              />
            </div>
            {touched.username && errors.username && (
              <p className="text-sm text-red-300">{errors.username}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <div className="flex items-center border-white border rounded-md h-10 w-60 sm:w-72 pl-2">
              <CiLock className="text-white text-3xl" />
              <input
                name="password"
                type="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Password"
                className="pl-3 w-full outline-0 bg-transparent text-white placeholder-white/70"
              />
            </div>
            {touched.password && errors.password && (
              <p className="text-sm text-red-300">{errors.password}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center mt-4">
          <Button type="submit" className="text-purple-700 font-semibold">
            Login
          </Button>

          <Link
            to="/forgot"
            className="text-gray-300 hover:underline text-[0.9rem] mt-2"
          >
            Forgot Password?
          </Link>

          <p className="text-gray-200 text-[0.9rem] mt-5">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-white hover:underline font-semibold">
              Sign Up
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

export function Button({ children, className, type, onClick }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`h-10 w-60 bg-white flex items-center justify-center rounded-md ${className} hover:bg-[#e3e3e3]`}
    >
      {children}
    </button>
  );
}

export default Login;
