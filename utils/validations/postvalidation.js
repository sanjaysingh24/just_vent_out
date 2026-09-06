import * as yup from "yup";

export const postSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required("Title is required")
    .max(150, "Title cannot exceed 150 characters"),

  content: yup
    .string()
    .trim()
    .required("Please write something first.")
    .max(3000, "Content cannot exceed 3000 characters"),

  language: yup
    .string()
    .oneOf(["en", "hi"])
    .required(),

  postAs: yup
    .string()
    .oneOf(["anonymous", "name"])
    .required(),

  name: yup
    .string()
    .trim()
    .when("postAs", {
      is: "name",
      then: (schema) =>
        schema.required("Please enter your name."),
      otherwise: (schema) => schema.nullable(),
    }),

  email: yup
    .string()
    .trim()
    .when("postAs", {
      is: "name",
      then: (schema) =>
        schema
          .required("Please enter your email.")
          .email("Please enter a valid email."),
      otherwise: (schema) => schema.nullable(),
    }),
});