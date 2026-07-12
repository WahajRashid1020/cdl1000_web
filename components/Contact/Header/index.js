import React, { useState } from "react";
import styled from "styled-components";
import { Col, Row, Button, Form, Input, Card } from "antd";
import apiRequest from "../../../common/apiRequest";

const Container = styled.div`
  background-image: url("https://storage.googleapis.com/cdl_website_assets/contactus/calculatorbg.png");
  background-repeat: no-repeat;
  background-size: cover;
  padding-block: 5rem;
`;
const Title = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 35pt;
  font-weight: 700;
  color: black;
  text-align: center;
  margin-bottom: 0px;
`;
const ButtonContWeb = styled.div`
  margin-top: 1rem;
  padding-bottom: 3rem;

  @media screen and (max-width: 574px) {
    display: none;
  }
`;
const ButtonContApp = styled.div`
  padding-bottom: 3rem;
  @media screen and (min-width: 574px) {
    display: none;
  }
`;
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
const AddressBox = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 12pt;
  font-weight: 700;
  color: black;
`;
const CardContainer = styled(Card)``;
export const Header = () => {
  const [form] = Form.useForm();
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const onFinish = async (e) => {
    setLoading(true);
    let body = {
      first_name: e.firstName,
      last_name: e.lastName,
      message: e.message,
      email: e.email,
    };
    const result = await apiRequest(process.env.NEXT_PUBLIC_BLOGS, {
      method: "post",
      url: "contact-us",
      data: body,
    });
    if (result.data.status === "pass") {
      setMsg(result.data.message);
      setLoading(false);
      form.resetFields();
    } else {
      return false;
    }
    setLoading(false);
  };


  return (
    <Container>
      <Row justify="center" align="center">
        <Col xs={22} sm={22} md={14} lg={14} xl={12} xxl={18}>
          <Row justify="center" align="center" style={{ marginTop: "4rem" }}>
            <Col xs={23} sm={23} md={20} lg={23} xl={22}>
              <Title>Contact Us</Title>
            </Col>
          </Row>

          <CardContainer>
            <Row justify="center" align="middle">
              <Col sm={22} xs={22} md={18} lg={22} xl={22} xxl={22}>
                <Form
                  form={form}
                  name="basic"
                  onFinish={onFinish}              
                  autoComplete="off"
                >
                  <Row
                    style={{
                      border: "0px solid #939393",
                      marginTop: "1.5rem",
                    }}
                    gutter={[20, 20]}
                    justify="center"
                  >
                    <Col xs={24} sm={12} md={10} lg={10} xl={10} xxl={10}>
                      <Form.Item
                        name="firstName"
                        rules={[
                          {
                            required: true,
                            message: "Please input your First Name",
                          },
                        ]}
                      >
                        <Input
                          style={{
                            height: 65,
                            border: "1px solid #939393",
                            width: "100%",
                          }}
                          placeholder="First Name"
                        />
                      </Form.Item>
                    </Col>
                    <Col
                      xs={{ span: 0 }}
                      sm={12}
                      md={10}
                      lg={10}
                      xl={10}
                      xxl={10}
                    >
                      <Form.Item
                        name="lastName"
                        rules={[
                          {
                            required: true,
                            message: "Please input your Last Name",
                          },
                        ]}
                      >
                        <Input
                          style={{
                            height: 65,
                            border: "1px solid #939393",
                            width: "100%",
                          }}
                          placeholder="Last Name"
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row justify="center">
                    <Col
                      xs={24}
                      sm={{ span: 0 }}
                      md={{ span: 0 }}
                      lg={{ span: 0 }}
                      xl={{ span: 0 }}
                      xxl={{ span: 0 }}
                    >
                      <Form.Item
                        name="lastName"
                        rules={[
                          {
                            required: true,
                            message: "Please input your Last Name",
                          },
                        ]}
                      >
                        <Input
                          style={{
                            height: 65,
                            border: "1px solid #939393",
                            width: "100%",
                          }}
                          placeholder="Last Name"
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row justify="center">
                    <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
                      <Form.Item
                        name="email"
                        rules={[
                          {
                            required: true,
                            message: "Please Enter Email",
                          },
                        ]}
                      >
                        <Input
                          style={{
                            height: 65,
                            width: "100%",
                            border: "1px solid #939393",
                          }}
                          placeholder="Email Address"
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row justify="center">
                    <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
                      <Form.Item
                        name="message"
                        rules={[
                          {
                            required: true,
                            message: "Please Enter Message",
                          },
                        ]}
                      >
                        <Input.TextArea
                          style={{
                            height: 100,
                            width: "100%",
                            border: "1px solid #939393",
                          }}
                          spellCheck
                          placeholder="Message"
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row justify="center">
                    <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
                      <ButtonContWeb>
                        <Row justify="end">
                          <CalButton
                            loading={loading}
                            size="large"
                            type="primary"
                            htmlType="submit"
                          >
                            SUBMIT
                          </CalButton>
                        </Row>
                      </ButtonContWeb>
                      <ButtonContApp>
                        <Row justify="center">
                          <CalButton
                            size="large"
                            type="primary"
                            htmlType="submit"
                            loading={loading}
                          >
                            SUBMIT
                          </CalButton>
                        </Row>
                      </ButtonContApp>
                    </Col>
                  </Row>
                </Form>
              </Col>
              <AddressBox style={{ color: "green" }}>{msg}</AddressBox>

              <div style={{ display: "flex", flexDirection: "column" }}>
                <AddressBox>
                  Address : 212 W Superior, unit 204 Chicago IL 60654
                </AddressBox>

                <AddressBox>
                  Phone : (872) 777-9899 <br />
                </AddressBox>

                <AddressBox>Email : Solutions@cdl1000.com</AddressBox>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d11879.458313760253!2d-87.6350582!3d41.8957694!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xd107b18f9990d220!2sCDL%201000%2C%20Inc.!5e0!3m2!1sen!2sus!4v1665605013783!5m2!1sen!2sus"
                width="600"
                height="450"
                style={{ border: "none" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </Row>
          </CardContainer>
        </Col>
      </Row>
    </Container>
  );
};
