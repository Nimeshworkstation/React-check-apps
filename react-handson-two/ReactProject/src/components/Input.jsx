import React, { useId } from "react";

export default function Input({
  label,
  type = "text",
  className = "",
  placeholder,
  ref,
  ...props
}) {
  const id = useId();
  return (
    <div className="w-full">
      {label && (
        <label className="inline-block mb-1 pl-1" htmlFor={id}>
          {label}
        </label>
      )}
      <input
        id={id}
        ref={ref}
        type={type}
        className={`${className}`}
        {...props}
      />
    </div>
  );
}
