import { useFormik } from "formik";
import InputFormik from "./InputFormik";
import * as Yup from "yup";
function Form() {
  const onSubmit = (values) => {
    console.log(values);
  };
  const validationSchema = Yup.object({
    name: Yup.string().required("name is required"),
    email: Yup.string().required("email is required"),
    phoneNumber: Yup.string().required("phone number is required"),
    password: Yup.string().required("password is required"),
  });
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phoneNumber: "",
      password: "",
    },
    onSubmit,
    validationSchema,
  });

  return (
    <div className="form-container">
      <form className="form" onSubmit={formik.handleSubmit}>
        <InputFormik name="name" label="Full Name" formik={formik} />
        <InputFormik name="email" label="Email Address" formik={formik} />
        <InputFormik name="phoneNumber" label="Phone Number" formik={formik} />
        <InputFormik
          name="password"
          label="Password"
          formik={formik}
          type="password"
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Form;
