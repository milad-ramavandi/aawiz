"use client"

import getUser from "@/apis/controllers";
import { IUserResponse } from "@/apis/dto";
import Button from "@/components/common/button";
import Input from "@/components/common/input";
import useAuth from "@/hooks/useAuth";
import { ILoginFormFeilds } from "@/types";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import * as Yup from "yup"

const schema = Yup.object({
  phone: Yup.string().required("phone number is required.").matches(/^((\+98|0)9\d{9})$/gm, "phone number is invalid."),
});

const LoginForm = () => {
  const { login } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors: {phone}, isSubmitting },
    reset,
  } = useForm<ILoginFormFeilds>({ resolver: yupResolver(schema) });
  const onSubmit: SubmitHandler<ILoginFormFeilds> = async (data) => {
    const user: IUserResponse = await getUser();
    login({
      gender: user.results[0].gender,
      name: {
        title: user.results[0].name.title,
        first: user.results[0].name.first,
        last: user.results[0].name.last,
      },
      phone: data.phone,
    });
    router.push("/dashboard");
    reset();
  };
  return (
      <div className="bg-gray-200 rounded-lg p-3 space-y-4 w-[400px]">
        <h1 className="text-2xl">Login</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col mb-5 space-y-0.5">
            <Input
              label="Phone Number"
              className="bg-gray-100 border border-gray-400 rounded-lg outline-0 py-1.5 px-1"
              {...register("phone")}
            />
            {phone?.message && (
              <span className="text-red-500 text-xs">
                {phone.message}
              </span>
            )}
          </div>
          <Button
            type="submit"
            label={isSubmitting ? "Loading..." : "Submit"}
            className="bg-black text-white py-2 px-4 rounded-lg cursor-pointer"
          />
        </form>
      </div>
  );
};

export default LoginForm;
