import React, { useState } from "react";
import { Col, Row, Button, Form, Input, Select, Alert } from "antd";
import styled from "styled-components";
import { State, City } from "country-state-city";
import apiRequest from "../../common/apiRequest";
import Image from "next/image";
const Container = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  background-color: #e4e835;
  padding-top: 5rem;
  @media screen and (max-width: 990px) {
    flex-wrap: wrap;
  }
`;

const LeftContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #e4e835;
  margin-bottom: 4.25rem;
  padding-block: 4rem;
  @media screen and (max-width: 990px) {
    padding-top: 5rem;
    padding-bottom: 0rem;
    margin-bottom: 0.25rem;
  }
`;
const RightContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #e4e835;
  padding-block: 5rem;
  @media screen and (max-width: 990px) {
    padding-block: 1rem;
  }
`;

const DrayageSignup = styled(Image)`
  margin-bottom: 20px;
  @media screen and (max-width: 990px) {
    margin-bottom: 0px;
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

const SelectStyled = styled(Select)`
  padding-block: 0.7rem;
  border: 1px solid #939393;
`;
const Signup = () => {
  const [form] = Form.useForm();
  const [state, setState] = useState();
  const [stateCode, setStateCode] = useState();
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const onFinish = async (e) => {
    setLoading(true);
    const body = {
      first_name: e.firstName,
      last_name: e.lastName,
      phone_number: e.phoneNumber,
      email: e.email,
      address: e.address,
      company_name: e.companyName,
      state: state,
      city: e.city,
      zip: e.zip,
      mc_Number: e.mcNumber,
      us_Dot_No: e.usDotNumber,
    };
    const result = await apiRequest(process.env.NEXT_PUBLIC_USER, {
      method: "post",
      url: "register",
      data: body,
    });
    if (result.status === 200) {
      setMsg(result.data.message);
      setLoading(false);
      form.resetFields();
    } else {
      setLoading(false);
      return false;
    }
    setLoading(false);
  };
  return (
    <Container>
      <LeftContainer style={{ border: "0px solid red" }}>
        <Row justify="center">
          <Col xs={20} sm={20} md={24} lg={24} xl={24} xxl={24}>
            <Row justify="center" style={{ marginBottom: "3rem" }}>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <DrayageSignup
                  width={500}
                  height={500}
                  objectFit="contain"
                  src="https://storage.googleapis.com/cdl_website_assets/login/drayagesignup.png"
                  alt="drysignup"
                />
              </Col>
            </Row>

            <Row justify="end">
              <Col
                xs={{ span: 0 }}
                sm={{ span: 0 }}
                md={{ span: 0 }}
                lg={20}
                xl={20}
                xxl={20}
              >
                <DrayageSignup
                  width={400}
                  height={400}
                  objectFit="contain"
                  src="https://storage.googleapis.com/cdl_website_assets/login/drayagesignupdots.png"
                  alt="signupdots"
                />
              </Col>
            </Row>
          </Col>
        </Row>
      </LeftContainer>

      <RightContainer style={{ border: "0px solid red" }}>
        <div
          style={{
            width: "90%",

            backgroundColor: "white",
            paddingTop: "4rem",
            marginTop: "1rem",
          }}
        >
          <Row
            justify="center"
            align="middle"
            style={{ border: "0px solid blue" }}
          >
            <Col xs={23} sm={23} md={23} lg={22} xl={23} xxl={22}>
              <Title> SIGN UP </Title>
              <SubTitle>Start your journey with CDL 1000</SubTitle>
            </Col>
          </Row>
          <Row justify="center">
            <Col xs={22} sm={23} md={21} lg={22} xl={19} xxl={17}>
              <Description>
                Sign up for FREE today and let us solve your biggest challenges
                and take advantage or every opportunity.
              </Description>
            </Col>
          </Row>
          <Row justify="center">
            <Col xs={21} sm={23} md={20} lg={22} xl={18} xxl={16}>
              <Description>
                From a single load to hundreds, we’ll keep your business moving
                in the right direction, with the latest technology and a
                dedicated 24/7 customer success team.{" "}
              </Description>
            </Col>
          </Row>

          <Row justify="center">
            <Col xs={20} sm={20} md={20} lg={20} xl={20} xxl={19}>
              <Form
                form={form}
                name="basic"
                onFinish={onFinish}
                autoComplete="off"
              >
                <Row
                  style={{ border: "0px solid #939393" }}
                  gutter={[20, 0]}
                  justify="center"
                >
                  <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Form.Item
                      name="firstName"
                      rules={[
                        {
                          required: true,
                          message: "Please input your First name",
                        },
                      ]}
                    >
                      <Input
                        style={{ height: 60, border: "1px solid #939393" }}
                        placeholder="First name"
                      />
                    </Form.Item>
                  </Col>
                  <Col
                    xs={24}
                    sm={12}
                    md={12}
                    lg={12}
                    xl={12}
                    xxl={12}
                    style={{ border: "0px solid black" }}
                  >
                    <Form.Item
                      name="lastName"
                      rules={[
                        {
                          required: true,
                          message: "Please input your Last name",
                        },
                      ]}
                    >
                      <Input
                        style={{ height: 60, border: "1px solid #939393" }}
                        placeholder="Last name"
                      />
                    </Form.Item>
                  </Col>
                </Row>

                <Row
                  style={{ border: "0px solid #939393" }}
                  gutter={[20, 0]}
                  justify="center"
                >
                  <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Form.Item
                      name="phoneNumber"
                      rules={[
                        {
                          required: true,
                          message: "Please input your Phone number",
                        },
                      ]}
                    >
                      <Input
                        style={{ height: 60, border: "1px solid #939393" }}
                        placeholder="Phone number"
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Form.Item
                      name="email"
                      rules={[
                        {
                          required: true,
                          message: "Please input your Email address",
                        },
                      ]}
                    >
                      <Input
                        style={{ height: 60, border: "1px solid #939393" }}
                        placeholder="Email address"
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row justify="center">
                  <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                    <Form.Item
                      name="companyName"
                      rules={[
                        {
                          required: true,
                          message: "Please input Company Name",
                        },
                      ]}
                    >
                      <Input
                        style={{
                          height: 55,
                          border: "1px solid #939393",
                        }}
                        placeholder="Company Name"
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row justify="center">
                  <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                    <Form.Item
                      name="address"
                      rules={[
                        { required: true, message: "Please input Address" },
                      ]}
                    >
                      <Input
                        style={{
                          height: 55,
                          border: "1px solid #939393",
                        }}
                        placeholder="Address"
                      />
                    </Form.Item>
                  </Col>
                </Row>

                <Row
                  style={{ border: "0px solid #939393" }}
                  gutter={[20, 0]}
                  justify="center"
                >
                  <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Form.Item
                      name="state"
                      rules={[
                        {
                          required: true,
                          message: "Please input your State ",
                        },
                      ]}
                    >
                      <SelectStyled
                        getPopupContainer={(trigger) => trigger.parentNode}
                        showSearch
                        optionFilterProp="children"
                        onChange={(e) => {
                          setState(e.split("_")[0]);
                          setStateCode(e.split("_")[1]);
                        }}
                        placeholder="States"
                        filterOption={(input, option) =>
                          option.children
                            .toLowerCase()
                            .indexOf(input.toLowerCase()) >= 0
                        }
                        style={{ height: 60, border: "1px solid #939393" }}
                      >
                        {State.getStatesOfCountry("US").map((item, index) => (
                          <Select.Option
                            key={index}
                            value={item.name + "_" + item.isoCode}
                          >
                            {item.name}
                          </Select.Option>
                        ))}
                      </SelectStyled>
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Form.Item
                      name="city"
                      rules={[
                        {
                          required: true,
                          message: "Please input your City name",
                        },
                      ]}
                    >
                      <SelectStyled
                        getPopupContainer={(trigger) => trigger.parentNode}
                        showSearch
                        optionFilterProp="children"
                        placeholder="Cities"
                        filterOption={(input, option) =>
                          option.children
                            .toLowerCase()
                            .indexOf(input.toLowerCase()) >= 0
                        }
                      >
                        {City.getCitiesOfState("US", stateCode).map(
                          (item, index) => (
                            <Select.Option key={index} value={item.name}>
                              {item.name}
                            </Select.Option>
                          )
                        )}{" "}
                      </SelectStyled>
                    </Form.Item>
                  </Col>
                </Row>

                <Row
                  style={{ border: "0px solid #939393" }}
                  gutter={[20, 0]}
                  justify="start"
                >
                  <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Form.Item
                      name="zip"
                      rules={[
                        {
                          required: true,
                          message: "Please input your Zip  ",
                        },
                      ]}
                    >
                      <Input
                        style={{ height: 60, border: "1px solid #939393" }}
                        placeholder="Zip"
                      />
                    </Form.Item>
                  </Col>
                </Row>

                <Row
                  style={{ paddingTop: "1rem" }}
                  gutter={[20, 0]}
                  justify="center"
                >
                  <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Form.Item
                      name="mcNumber"
                      rules={[
                        {
                          required: true,
                          message: "Please input your MC num ",
                        },
                      ]}
                    >
                      <Input
                        style={{ height: 45, border: "1px solid #939393" }}
                        placeholder="MC number"
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Form.Item
                      name="usDotNumber"
                      rules={[
                        {
                          required: true,
                          message: "Please input US dot number ",
                        },
                      ]}
                    >
                      <Input
                        style={{ height: 45, border: "1px solid #939393" }}
                        placeholder="US Dot number"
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
                      SIGN UP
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
                      SIGN UP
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
    </Container>
  );
};

export default Signup;
