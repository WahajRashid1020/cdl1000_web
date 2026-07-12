import React, { useState } from "react";
import { Col, Row, Button, Form, Input, Alert } from "antd";
import styled from "styled-components";
import apiRequest from "../../common/apiRequest";
import { useRouter } from "next/router";
import Image from "next/image";
import {dispatch, useStateValue } from "../../context/GlobalContextProvider";
const Container = styled.div`

  background-color: #e4e835;
  padding-top: 5rem;
  @media screen and (max-width: 990px) {
    flex-wrap: wrap;
  }
`;
const LeftContainer = styled.div`
  height: 100%;
  background-color: #e4e835;
  margin-bottom: 0.25rem;
  padding-block: 4rem;
  @media screen and (max-width: 990px) {
    padding-top: 5rem;
    padding-bottom: 0rem;
    margin-bottom: 5rem;
  }
`;
const RightContainer = styled.div`
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #e4e835;

  padding-block: 5rem;
  @media screen and (max-width: 990px) {
    padding-block: 1rem;
  }
`;
const Description = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 18pt;
  font-weight: 200;
  color: black;
  text-align: center;
`;
const Title = styled.div`
  font-family: "Montserrat", sans-serif;
  font-size: 16pt;
  font-weight: 700;
  color: black;
  text-align: center;
`;
const SubTitle = styled.div`
  font-family: "Montserrat", sans-serif;
  font-size: 55pt;
  font-weight: 700;
  color: black;
  text-align: center;
  @media screen and (max-width: 1708px) {
    font-size: 40pt;
  }
  @media screen and (max-width: 1198px) {
    font-size: 34pt;
  }
  @media screen and (max-width: 1020px) {
    font-size: 30pt;
  }
`;
const AskRuby = styled(Button)`
  background-color: #fa4515;
  border-color: #fa4515;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 3rem;
  height: 3rem;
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
const DrayageSignup = styled(Image)`
  object-fit: contain;
  margin-bottom: 2rem;

  @media screen and (max-width: 1027px) {
    margin-bottom: 1.5rem;
  }
  @media screen and (max-width: 1084px) {
    margin-bottom: 3rem;
  }
  @media screen and (max-width: 1024px) {
    margin-bottom: 6rem;
  }
  @media screen and (max-width: 1600) {
    margin-bottom: 0rem;
  }
`;
const Login = () => {
  const [form] = Form.useForm();
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const onFinish = async (e) => {
    setLoading(true);
    const body = {
      email: e.email,
      password: e.password,
    };
    const result = await apiRequest(process.env.NEXT_PUBLIC_USER, {
      method: "post",
      url: "login",
      data: body,
    });
    if (result.status === 200) {
      await localStorage.setItem("@user", JSON.stringify(result.data.data));
      await localStorage.setItem("@token", result.data.jwtToken);
      await localStorage.setItem(
        "@nuance",
        JSON.stringify(result.data.nuance_data)
      );
      setMsg(result.data.message);
      setLoading(false);
      form.resetFields();
      router.push("/quote");
    } else {
      setLoading(false);
      return false;
    }
    setLoading(false);
  };

  return (
    <Container>
      <Row justify="space-between" align="middle">
      <Col xs={24} sm={24} md={14} lg={14} xl={14} xxl={14}>
      <LeftContainer>
        <Row justify="center">
          <Col xs={20} sm={20} md={24} lg={24} xl={24} xxl={24}>
            <Row justify="center">
              <Col xs={24} sm={24} md={24} lg={16} xl={17} xxl={19}>
                <DrayageSignup
                  objectFit="contain"
                  width={520}
                  height={520}
                  src="https://storage.googleapis.com/cdl_website_assets/login/drayagesignup.png"
                  alt="drayagesignup"
                />
              </Col>
            </Row>

            <Row justify="end" style={{ marginTop: "1rem" }}>
              <Col
                xs={{ span: 0 }}
                sm={{ span: 0 }}
                md={{ span: 0 }}
                lg={17}
                xl={18}
                xxl={20}
              >
                <DrayageSignup
                  objectFit="contain"
                  width={500}
                  height={500}
                  src="https://storage.googleapis.com/cdl_website_assets/login/drayagesignupdots.png"
                  alt="drayagesignupdots"
                />
              </Col>
            </Row>
          </Col>
        </Row>
      </LeftContainer>
      </Col>
      <Col xs={24} sm={24} md={8} lg={8} xl={8} xxl={8}>
      <RightContainer>
        <div
          style={{
            width: "90%",

            backgroundColor: "white",
            paddingTop: "4rem",
            marginTop: "1rem",
          }}
        >
          <Row justify="center" align="middle">
            <Col xs={23} sm={23} md={23} lg={22} xl={23} xxl={22}>
              <Title> SIGN IN </Title>
              <SubTitle>Start your journey with CDL 1000</SubTitle>
            </Col>
          </Row>
          <Row justify="center">
            <Col xs={22} sm={23} md={21} lg={22} xl={19} xxl={17}>
              <Description>
                Sign in for FREE today and let us solve your biggest challenges
                and take advantage or every opportunity.
              </Description>
            </Col>
          </Row>
          <Row justify="center">
            <Col xs={21} sm={23} md={20} lg={22} xl={18} xxl={16}>
              <Description>
                From a single load to hundreds, we’ll keep your business moving
                in the right direction, with the latest technology and aF
                dedicated 24/7 customer success team.{" "}
              </Description>
            </Col>
          </Row>
          <Row justify="center">
            <Col xs={20} sm={20} md={20} lg={20} xl={20} xxl={19}>
              <Form name="basic" onFinish={onFinish} autoComplete="off">
                <Row justify="center">
                  <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                    <Form.Item
                      name="email"
                      rules={[
                        {
                          required: true,
                          message: "Please input Email Address",
                        },
                      ]}
                    >
                      <Input
                        style={{
                          height: 55,
                          border: "1px solid #939393",
                        }}
                        placeholder="Enter Email Address"
                      />
                    </Form.Item>
                  </Col>
                </Row>

                <Row justify="center">
                  <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                    <Form.Item
                      name="password"
                      rules={[
                        { required: true, message: "Please input Password" },
                      ]}
                    >
                      <Input.Password
                        style={{
                          height: 55,
                          border: "1px solid #939393",
                        }}
                        placeholder="Enter Password"
                      />
                    </Form.Item>
                  </Col>
                </Row>

                <ButtonContWeb>
                  <Row justify="start">
                    <AskRuby
                      loading={loading}
                      size="large"
                      type="primary"
                      htmlType="submit"
                    >
                      Login
                    </AskRuby>
                  </Row>
                </ButtonContWeb>
                <ButtonContApp>
                  <Row justify="center">
                    <AskRuby
                      loading={loading}
                      size="large"
                      type="primary"
                      htmlType="submit"
                    >
                      Login
                    </AskRuby>
                  </Row>
                </ButtonContApp>
              </Form>
              {msg ? (
                <Row justify="center" style={{ marginBottom: "2rem" }}>
                  <Alert
                    message="Success"
                    description={msg}
                    type="success"
                    showIcon
                    closable
                  />
                </Row>
              ) : null}
            </Col>
          </Row>
        </div>
      </RightContainer>
      </Col>
      </Row>
    </Container>
  );
};

export default Login;
