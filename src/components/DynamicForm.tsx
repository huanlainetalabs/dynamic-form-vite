import React, { Fragment } from "react";
import { Button, Form } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { ICondition } from "../types";
import ConditionRow from "./ConditionRow";
import { attributes } from "../data/attributes";

const DynamicForm = () => {
  const [form] = Form.useForm();

  const onFinish = (values: { conditions: ICondition[] }) => {
    console.log("Form data:", values.conditions);
  };

  return (
    <Form form={form} layout="vertical" onFinish={onFinish} autoComplete="off">
      <Form.List name="conditions">
        {(fields, { add, remove }) => (
          <>
            {fields.map((field, index) => {
              const isLast = index === fields.length - 1;
              return (
                <React.Fragment key={field.key}>
                  <ConditionRow
                    field={field}
                    remove={remove}
                    add={add}
                    isLast={isLast}
                    attributes={attributes}
                    form={form}
                  />

                  {!isLast && (
                    <div
                      style={{
                        paddingLeft: 30,
                        marginBottom: 24,
                      }}
                    >
                      <Button type="primary">AND</Button>
                    </div>
                  )}
                </React.Fragment>
              );
            })}

            {fields.length === 0 && (
              <Form.Item>
                <Button
                  type="dashed"
                  onClick={() => add()}
                  icon={<PlusOutlined />}
                >
                  Add Condition
                </Button>
              </Form.Item>
            )}
          </>
        )}
      </Form.List>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          Estimate data size
        </Button>
      </Form.Item>
    </Form>
  );
};

export default DynamicForm;
