import { model, Schema } from "mongoose";

const userSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    min: [5, "Too short name"],
    max: [50, "Too Long name"],
  },
  email: {
    type: String,
    required: true,
    validate: {
      validator: function (v: any) {
        return /^[a-zA-Z0-9]+(?:\.[a-zA-Z0-9]+)*@[a-zA-Z0-9]+(?:\.[a-zA-Z0-9]+)*$/.test(
          v
        );
      },
      message: (props: any) => `${props.value} is not a valid email!`,
    },
    unique: true, 
  },
  password: {
    type: String,
    required: true,
    min: [8, "Too short password"],
    validator: {
      validator: function (v: any) {
        return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(v);
      },
      message: (props: any) => `${props.value} is not a valid email!`,
    },
  },
  phonenumber: {
    type: String,
    required: true,
    validate: {
      validator: function (v: any) {
        return /^(?:\\+?88)?01[3-9]\d{8}$/.test(v);
      },
      message: (props: any) => `${props.value} is not a valid phone number!`,
    },
    unique: true, 
  },
  role: {
    type: String,
    enum: {
      values: ["admin", "customer"],
      message: "${VALUE}   is not a valid role!",
    },
    required: true,
  },
});
const User = model<IUser>("user", userSchema);

export default User;
