import type { ButtonHTMLAttributes } from "react";

interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  className: string;
  onClick?: () => void;
}

const Button = ({ label, className, onClick, ...props }: IButtonProps) => {
  return (
    <button className={className} onClick={onClick} {...props}>
      {label}
    </button>
  );
};

export default Button;
