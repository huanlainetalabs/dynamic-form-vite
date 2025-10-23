import { AttributeDataType, OperatorDataType } from "../types";

export const mapAttributeToOperator = (
  attributeType: AttributeDataType | undefined
): OperatorDataType | undefined => {
  switch (attributeType) {
    case AttributeDataType.STRING:
      return OperatorDataType.TEXT;
    case AttributeDataType.NUMBER:
      return OperatorDataType.NUMBER;
    case AttributeDataType.TIMESTAMP:
      return OperatorDataType.TIME;
    case AttributeDataType.BOOL:
      return OperatorDataType.BOOL;
    default:
      return undefined;
  }
};

export const mapOperatorToAttribute = (
  operatorType: OperatorDataType
): AttributeDataType | string => {
  switch (operatorType) {
    case OperatorDataType.TEXT:
      return AttributeDataType.STRING;
    case OperatorDataType.NUMBER:
      return AttributeDataType.NUMBER;
    case OperatorDataType.TIME:
      return AttributeDataType.TIMESTAMP;
    case OperatorDataType.BOOL:
      return AttributeDataType.BOOL;
    default:
      return "";
  }
};

export const numberInputProps = {
  onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => {
    const value = (e.target as HTMLInputElement).value;
    // Chỉ cho phép nhập số hoặc dấu "-" ở đầu
    if (!/[0-9\-]/.test(e.key)) e.preventDefault();
    if (e.key === "-" && value.length > 0) e.preventDefault();
  },
  onPaste: (e: React.ClipboardEvent<HTMLInputElement>) => {
    const paste = e.clipboardData.getData("text");
    if (!/^-?\d*$/.test(paste)) e.preventDefault();
  },
  style: { height: 40, width: "100%" },
};
