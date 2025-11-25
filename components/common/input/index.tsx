import { forwardRef, type InputHTMLAttributes } from "react";

interface IInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  className:string
}

const Input = forwardRef<HTMLInputElement, IInputProps>(
  ({ label, className, ...props }, ref) => {
    return (
      <div className="flex flex-col space-y-1.5">
        {label && <span>{label}</span>}
        <input
          type="text"
          ref={ref} 
          {...props}
          className={className}
          autoComplete="off"
        />
      </div>
    );
  }
);

export default Input;
