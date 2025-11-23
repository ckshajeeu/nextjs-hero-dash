"use client"

import { Input } from "@heroui/input";
import { useState } from "react";


export default function PasswordInput({
  label, placeholder, name
}: { label: string, placeholder: string, name: string }) {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible)

  return (
    <Input
      isRequired
      label={label}
      labelPlacement="inside"
      placeholder={placeholder}
      name={name}
      variant="bordered"
      endContent={
        <button tabIndex={-1} className="text-default-400 cursor-pointer translate-y-2" type="button" onClick={toggleVisibility}>
          {
            isVisible ? <span className="solar--eye-closed-linear w-6 h-6 translate-y-1" /> :
              <span className="solar--eye-bold w-6 h-6" />
          }
        </button>
      }
      type={isVisible ? "text" : "password"}
    />
  )
}