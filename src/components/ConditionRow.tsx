import React, { useEffect } from "react";
import {
  Form,
  InputNumber,
  DatePicker,
  Select,
  Space,
  Input,
  Button,
  FormListFieldData,
  Flex,
} from "antd";
import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { OPERATORS } from "../data/operators";
import { IAttribute, OperatorDataType } from "../types";
import { mapAttributeToOperator } from "../utils/functions";
import CustomInputNumber from "./input/CustomInputNumber";

const { RangePicker } = DatePicker;

interface ConditionRowProps {
  field: FormListFieldData;
  remove: (name: number) => void;
  attributes: IAttribute[];
  form: any;
  add?: (...args: any[]) => void;
  isLast?: boolean;
}

const ConditionRow: React.FC<ConditionRowProps> = ({
  field,
  remove,
  attributes,
  form,
  add,
  isLast,
}) => {
  const attr = Form.useWatch(["conditions", field.name, "attribute"], form);
  const operator = Form.useWatch(["conditions", field.name, "operator"], form);

  const attrType = mapAttributeToOperator(
    attributes.find((a) => a.key === attr)?.dataType
  );

  const getOperatorOptions = (type?: string) =>
    type
      ? Object.entries(OPERATORS[type as keyof typeof OPERATORS]).map(
          ([value, label]) => ({ label, value })
        )
      : [];

  const renderValueInput = (
    fieldType?: OperatorDataType,
    operator?: string
  ) => {
    switch (fieldType) {
      case OperatorDataType.TEXT:
        return <Select mode="tags" placeholder="Enter values" />;
      case OperatorDataType.NUMBER:
        if (operator === "between") {
          return (
            <Space>
              <CustomInputNumber placeholder="Min" />
              <CustomInputNumber placeholder="Max" />
            </Space>
          );
        }
        return <CustomInputNumber placeholder="Enter value" />;
      case OperatorDataType.TIME:
        if (operator === "between") return <RangePicker />;
        return <DatePicker />;
      case OperatorDataType.BOOL:
        return (
          <Select
            placeholder="Select value"
            options={[
              { label: "True", value: true },
              { label: "False", value: false },
            ]}
          />
        );
      default:
        return <Input placeholder="Enter value" />;
    }
  };

  return (
    <Flex gap={4}>
      <Form.Item
        label="Attribute"
        name={[field.name, "attribute"]}
        fieldKey={field.fieldKey}
        rules={[{ required: true, message: "Select attribute" }]}
        style={{ flex: 1 }}
      >
        <Select
          placeholder="Select attribute"
          optionLabelProp="label"
          options={attributes.map((a) => ({
            label: a.name,
            value: a.key,
            title: `${a.name} - ${a.dataType}`,
          }))}
          optionRender={(option) => <span>{option.data.title}</span>}
          onChange={(e) => {
            form.setFieldsValue({
              conditions: {
                [field.name]: {
                  operator: undefined,
                  value: undefined,
                  attribute: e,
                },
              },
            });
          }}
        />
      </Form.Item>

      <Form.Item
        label="Operator"
        name={[field.name, "operator"]}
        fieldKey={field.fieldKey}
        rules={[{ required: true, message: "Select operator" }]}
        style={{ flex: 1 }}
      >
        <Select
          placeholder="Select operator"
          options={getOperatorOptions(attrType)}
        />
      </Form.Item>

      <Form.Item
        label="Value"
        name={[field.name, "value"]}
        fieldKey={field.fieldKey}
        style={{ flex: 1 }}
        rules={[{ required: true, message: "required" }]}
      >
        {renderValueInput(attrType, operator)}
      </Form.Item>

      <div
        style={{
          width: "64px",
        }}
      >
        <Button
          type="text"
          icon={
            <DeleteOutlined
              style={{
                color: "#722ed1",
                fontSize: 18,
                cursor: "pointer",
              }}
            />
          }
          onClick={() => remove(field.name)}
        />

        {isLast ? (
          <Button
            type="text"
            icon={
              <PlusOutlined
                style={{
                  color: "#722ed1",
                  fontSize: 18,
                }}
              />
            }
            onClick={() => add && add()}
          />
        ) : (
          <div></div>
        )}
      </div>
    </Flex>
  );
};

export default ConditionRow;
