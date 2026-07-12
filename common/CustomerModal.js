import { Button, Col, Form, Input, Modal, Row } from "antd";
import React, { useState } from "react";
import { AiFillMail, AiFillPhone } from "react-icons/ai";
import InputMask from "react-input-mask";
import styled from "styled-components";
import apiRequest from "./apiRequest";
const CalButton = styled(Button)`
  background-color: #fa4515;
  border-color: #fa4515;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 3rem;
  height: 3rem;
`;
const CustomerModal = ({ destroy }) => {
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const validateEmail = (email) => {
    const re = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return re.test(String(email).toLowerCase());
  };
  const onRequestFinish = async (e) => {
    const body = {
      name: e.name,
      email: e.email,
      phone: e.phone,
      calculator_type: 2,
    };
    setIsLoading(true);
    const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
      method: "post",
      url: `request_a_call`,
      data: body,
    });
    if (result?.status === 200 || result?.status === 201) {
      Modal.success({
        title: result.data.message?.split("*")?.map((item, i) => (
          <div key={i}>
            {item}
            {"\n"}
          </div>
        )),
        onOk: () => destroy.destroyAll(),
      });
      form.resetFields();
      setIsLoading(false);
    } else {
      setIsLoading(false);
      return false;
    }
    setIsLoading(false);
  };
  return (
    <div>
      <Form
        onKeyPress={(e) => {
          e.key === "Enter" && e.preventDefault();
        }}
        onSubmit={(e) => {
          e.preventDefault();
        }}
        name="basic"
        layout="vertical"
        onFinish={onRequestFinish}
        autoComplete="off"
        form={form}
      >
        <Row
          style={{
            border: "0px solid #939393",
            marginTop: 10,
          }}
          gutter={[20, 0]}
          justify="center"
        >
          <Col xs={{ span: 24 }} sm={24} md={24} lg={24} xl={24} xxl={24}>
            <Form.Item
              label="Email"
              name="email"
              type="email"
              rules={[
                {
                  required: true,
                  type: "email",
                  message: "Please input your Email",
                },
              ]}
            >
              <Input
                onBlur={async (e) => {
                  if (validateEmail(e.target.value)) {
                    const body = {
                      email: e.target.value,
                    };
                    const result = await apiRequest(
                      process.env.NEXT_PUBLIC_CALCULATORS,
                      {
                        method: "post",
                        url: "customer",
                        data: body,
                      }
                    );
                    if (result.status === 200) {
                      form.setFieldsValue({
                        name: result.data.data.name,
                        phone: result.data.data.phone,
                      });
                    } else {
                      form.resetFields([
                        "name",
                        "companyAddress",
                        "companyName",
                        "phone",
                      ]);
                    }
                  }
                }}
                style={{
                  height: 60,
                  border: "1px solid #939393",
                }}
                placeholder="Email"
                prefix={<AiFillMail style={{ marginRight: 10 }} size={20} />}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
            <Form.Item
              name="name"
              label="Name"
              rules={[
                {
                  required: true,
                  message: "Please input your Phone",
                },
              ]}
            >
              <Input
                style={{
                  height: 60,
                  border: "1px solid #939393",
                }}
                placeholder={"Name"}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
            <Form.Item
              name="phone"
              label="Phone Number"
              rules={[
                {
                  required: true,
                  message: "Please input your Phone",
                },
              ]}
            >
              <InputMask
                mask="(999) 999 9999"
                // className="phonemask"
              >
                {(inputProps) => (
                  <Input
                    style={{
                      height: 60,
                      border: "1px solid #939393",
                    }}
                    prefix={
                      <AiFillPhone style={{ marginRight: 10 }} size={20} />
                    }
                    {...inputProps}
                    placeholder={"Phone Number"}
                  />
                )}
              </InputMask>
            </Form.Item>
          </Col>
          <CalButton
            size="large"
            type="primary"
            htmlType="submit"
            loading={isLoading}
            style={{ width: "100%" }}
          >
            SUBMIT
          </CalButton>
        </Row>
      </Form>
    </div>
  );
};

export default CustomerModal;
