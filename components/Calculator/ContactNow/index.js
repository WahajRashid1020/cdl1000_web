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
const Title = styled(Typography.Title)`
  font-family: "Montserrat";
  margin-block: 2rem;
  text-align: center;
`;
const ContactNow = ({ isModal, setIsModal, calcType, Phone, Email, Name }) => {
  console.log(Phone);
  console.log(Email);
  const [formContact] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [pref, setPref] = useState(1);
  useEffect(() => {
    formContact.setFieldsValue({
      email: Email,
      phone: Phone,
      name:Name
    });
  }, [formContact, Email, Phone, Name]);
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
      });
      formContact.resetFields();
      setIsModal(false);
      setIsLoading(false);
    } else {
      setIsLoading(false);
      return false;
    }
    setIsLoading(false);
  };

  return (
    <Modal visible={isModal} footer={false} onCancel={() => setIsModal(false)}>
      <Form
        name="basic"
        onFinish={onRequestFinish}
        onValuesChange={(e, r) => {
          setPref(r.pref);
        }}
        autoComplete="off"
        form={formContact}
      >
        <Row justify="center">
          <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
            <Title level={3}>How would you like to be contacted</Title>
          </Col>
          <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
            <Form.Item name="name">
              <Input
                prefix={<FaUserAlt style={{ marginRight: 10 }} size={20} />}
                style={{
                  height: 60,
                  border: "1px solid #939393",
                }}
                placeholder="Name (optional)"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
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
                placeholder="Email"
                prefix={<AiFillMail style={{ marginRight: 10 }} size={20} />}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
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
          {/* <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
            <Form.Item
              name="pref"
              rules={[
                {
                  required: true,
                  message: "Please input your Phone",
                },
              ]}
              initialValue={1}
            >
              <Segmented
                size="large"
                options={[
                  { label: "Email", value: 1 },
                  { label: "Phone", value: 2 },
                ]}
              />
            </Form.Item>
          </Col>
          {pref === 1?(
          <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
            <Form.Item name="que">
              <Input
                              prefix={<FaQuestion style={{ marginRight: 10 }} size={20} />}

                style={{
                  height: 60,
                  border: "1px solid #939393",
                }}
                placeholder="Additional Input (optional)"
              />
            </Form.Item>
          </Col>
          ):null} */}
          <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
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
    </Modal>
  );
};

export default ContactNow;
