import React from "react";
import { InputNumber } from "antd";
import type { InputNumberProps } from "antd";

const CustomInputNumber: React.FC<InputNumberProps> = (props) => {
  return (
    <InputNumber
      {...props}
      style={props.style || {}}
      onKeyPress={(e) => {
        const value = (e.target as HTMLInputElement).value;
        if (!/[0-9\-]/.test(e.key)) e.preventDefault(); // chỉ cho nhập số hoặc "-"
        if (e.key === "-" && value.length > 0) e.preventDefault(); // "-" chỉ cho phép ở đầu
        props.onKeyPress?.(e); // gọi lại onKeyPress gốc nếu có
      }}
      onPaste={(e) => {
        const paste = e.clipboardData.getData("text");
        if (!/^-?\d*$/.test(paste)) e.preventDefault();
        props.onPaste?.(e); // gọi lại onPaste gốc nếu có
      }}
    />
  );
};

export default CustomInputNumber;
