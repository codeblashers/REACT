import React from "react";
import { useForm } from "react-hook-form";

function ContactForm() {
  const { register, handleSubmit, formState: { errors },reset } = useForm();

  const onSubmit = (data) => {
    alert(`Hello ${data.name}, form submitted!`);
    console.log(data);
    reset(); 
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Contact Us 📩</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Name:</label>
          <input {...register("name", { required: true })} />
          {errors.name && <p style={{ color: "red" }}>Name is required</p>}
        </div>
        <br />

        <div>
          <label>Email:</label>
          <input {...register("email", { required: true })} />
          {errors.email && <p style={{ color: "red" }}>Email is required</p>}
        </div>
       <br />
        <div>
          <label>Message:</label>
          <textarea {...register("message")} />
        </div>

        <button type="submit" style={{ marginTop: "10px" }}>Submit</button>
      </form>
    </div>
  );
}

export default ContactForm;
