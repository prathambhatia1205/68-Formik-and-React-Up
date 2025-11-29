import { BiCartDownload } from "react-icons/bi";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import { MdAlternateEmail } from "react-icons/md";
import { Button } from "./Starting";

function Forgor() {
  function handleForgor(values) {
    console.log("Forgot Password:", values.email);
  }

  const schema = Yup.object().shape({
    email: Yup.string().email().required(),
  });

  const { handleSubmit, handleChange, values, errors, touched, handleBlur } =
    useFormik({
      initialValues: { email: "" },
      validationSchema: schema,
      onSubmit: handleForgor,
    });

  return (
    <div className="h-auto w-full bg-backgrey flex items-center justify-center py-10 flex-grow">
      <form
        onSubmit={handleSubmit}
        className="min-h-[80vh] min-w-[80vw] bg-purple-700 flex flex-col items-center py-4 gap-4 rounded-3xl justify-around"
      >
        <BiCartDownload className="text-white text-9xl" />

        <div className="flex flex-col gap-4">
          <h1 className="text-white text-3xl">Send code to your email.</h1>

          <div>
            <div className="flex items-center border-white border rounded-md h-10 w-60 sm:w-72 pl-2">
              <MdAlternateEmail className="text-white text-2xl" />
              <input
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Email"
                className="pl-3 bg-transparent outline-0 text-white placeholder-white/70 w-full"
              />
            </div>

            {touched.email && errors.email && (
              <p className="text-sm text-red-300">{errors.email}</p>
            )}
          </div>
        </div>

        <Button type="submit" className="text-purple-700 font-semibold">
          Send Code
        </Button>

        <p className="text-gray-300 text-[0.9rem] mt-5">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-white underline">
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Forgor;
