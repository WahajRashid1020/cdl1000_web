import {
  Form,
  Modal,
  Row,
  Col,
  Input,
  Button,
  Typography,
  Segmented,
} from "antd";
import React, { useEffect, useState } from "react";
import { AiFillMail, AiFillPhone } from "react-icons/ai";
import { FaUserAlt, FaQuestion } from "react-icons/fa";
import InputMask from "react-input-mask";
import styled from "styled-components";
import apiRequest from "../../../common/apiRequest";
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
const Title = styled.p`
  font-family: "Montserrat";
  margin-bottom: 1rem;
  text-align: center;
  font-weight: normal;
  font-size: 18px;
`;
const ContactForm = ({ destroy, Email, Phone, calcType }) => {
  const [formContact] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    formContact.setFieldsValue({
      email: Email,
      phone: Phone,
    });
  }, []);
  const validateEmail = (email) => {
    const re = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return re.test(String(email).toLowerCase());
  };
  const onRequestFinish = async (e) => {
    const body = {
      name: e.name,
      email: e.email,
      phone: e.phone,
      calculator_type: calcType,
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
      formContact.resetFields();
      setIsLoading(false);
    } else {
      setIsLoading(false);
      return false;
    }
    setIsLoading(false);
  };
  return (
    <Form
      name="basic"
      onFinish={onRequestFinish}
      autoComplete="off"
      form={formContact}
      style={{ marginLeft: "-38px" }}
    >
      <Row justify="center">
        <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
          <Title >How would you like to be contacted</Title>
        </Col>

        <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
          <Form.Item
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
              autoComplete="off"
              style={{
                height: 60,
                border: "1px solid #939393",
              }}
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
                    formContact.setFieldsValue({
                      phone: result.data.data.phone,
                    });
                  } else {
                    formContact.resetFields(["phone"]);
                  }
                }
              }}
              placeholder="Email"
              prefix={<AiFillMail style={{ marginRight: 10 }} size={20} />}
            />
          </Form.Item>
        </Col>
        <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
          <Form.Item
            name="phone"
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
                  prefix={<AiFillPhone style={{ marginRight: 10 }} size={20} />}
                  {...inputProps}
                  placeholder={"Phone Number"}
                />
              )}
            </InputMask>
          </Form.Item>
        </Col>

        <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
          <CalButton
            size="large"
            type="primary"
            htmlType="submit"
            loading={isLoading}
            style={{ width: "100%" }}
          >
            SUBMIT
          </CalButton>
        </Col>
      </Row>
    </Form>
  );
};

export default ContactForm;
