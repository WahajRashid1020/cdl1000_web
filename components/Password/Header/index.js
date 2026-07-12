import React, { useState } from "react";
import styled from "styled-components";
import { Col, Row, Button, Form, Input, Card, message } from "antd";
import apiRequest from "../../../common/apiRequest";
import PasswordStrengthBar from "react-password-strength-bar";
import { useRouter } from "next/router";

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
  padding-bottom: 1rem;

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
  const router = useRouter();
  const { id } = router.query;
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [rpassword, setRPassword] = useState("");
  const [score, setScore] = useState(0);
  const onFinish = async (e) => {
    setLoading(true);
    let body = {
      user_id: Number(id),
      password: password,
    };
    const result = await apiRequest(process.env.NEXT_PUBLIC_USER, {
      method: "put",
      url: "reset-password",
      data: body,
    });
    if (result.status === 204) {
      setLoading(false);
      form.resetFields();
      message.success("Password Set Successfully");
      router.push("/login");
    } else {
      return false;
    }
    setLoading(false);
  };

  return (
    <Container>
      <Row justify="center" align="center">
        <Col xs={22} sm={22} md={8} lg={8} xl={8} xxl={8}>
          <Row justify="center" align="center" style={{ marginTop: "4rem" }}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24}>
              <Title>Set New Password</Title>
            </Col>
          </Row>

          <CardContainer>
            <Row justify="center" align="middle">
              <Col sm={24} xs={24} md={24} lg={24} xl={24} xxl={24}>
                <Form
                  form={form}
                  name="basic"
                  onFinish={onFinish}
                  autoComplete="off"
                  layout="vertical"
                >
                  <Row justify="center">
                    <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                      <Form.Item
                        label="Password"
                        name="password"
                        style={{ marginBottom: 0 }}
                      >
                        <Input.Password
                          style={{
                            height: 65,
                            width: "100%",
                            border: "1px solid #939393",
                          }}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="New Password"
                        />
                        <PasswordStrengthBar
                          password={password}
                          onChangeScore={(e) => setScore(e)}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                      <Form.Item label="Re-enter Password" name="rpassword">
                        <Input.Password
                          style={{
                            height: 65,
                            width: "100%",
                            border: "1px solid #939393",
                          }}
                          onChange={(e) => setRPassword(e.target.value)}
                          placeholder="Re-enter Password"
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row justify="center">
                    <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                      <ButtonContWeb>
                        <Row justify="end">
                          <CalButton
                            loading={loading}
                            size="large"
                            type="primary"
                            htmlType="submit"
                            disabled={
                              score >= 3 && password === rpassword
                                ? false
                                : true
                            }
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
                            disabled={
                              score >= 3 && password === rpassword
                                ? false
                                : true
                            }
                          >
                            SUBMIT
                          </CalButton>
                        </Row>
                      </ButtonContApp>
                    </Col>
                  </Row>
                </Form>
              </Col>
            </Row>
          </CardContainer>
        </Col>
      </Row>
    </Container>
  );
};
