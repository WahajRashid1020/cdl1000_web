import React, { useEffect, useState } from "react";
import { Col, Row, Button } from "antd";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";
import Image from "next/image";

const Container = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  @media screen and (min-width: 1023px) {
    height: 110vh;
  }
  @media screen and (min-width: 1723px) {
    height: 100vh;
  }

  @media screen and (max-width: 1024px) {
    flex-wrap: wrap;
  }
`;

const LeftContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: bottom;
  background-color: #fa4515;
  @media screen and (max-width: 1024px) {
    padding-top: 5rem;
  }
  @media screen and (min-width: 2200px) {
    padding-bottom: 20rem;
  }
  padding-bottom: 5rem;
`;
const RightContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: bottom;
  background-color: #e4e835;
  @media screen and (min-width: 2200px) {
    padding-bottom: 20rem;
  }
  @media screen and (max-width: 1024px) {
    padding-top: 5rem;
  }
  padding-bottom: 5rem;
`;

const Description = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 18pt;
  font-weight: 200;
  line-height: 130%;
  color: black;
  text-align: center;
`;

const Title = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: 25pt;
  font-weight: 700;

  color: black;
  text-align: center;
`;

const LearnMore = styled(Button)`
  background-color: #e4e835;
  border-color: #e4e835;
  color: black;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  height: 3rem;
`;
const Trackingload = () => {
  const router = useRouter();
  const [user, setUser] = useState(null);
  useEffect(() => {
    const fetchUserSesssion = async () => {
      const result = await localStorage.getItem("@user");
      setUser(JSON.parse(result));
    };
    fetchUserSesssion();
  }, []);
  return (
    <Container>
      <LeftContainer>
        <Row justify="center" align="bottom">
          <Col xs={20} sm={20} md={15} lg={18} xl={17} xxl={15}>
            <Row justify="center">
              <Col xs={24} sm={24} md={15} lg={18} xl={17} xxl={15}>
                <AnimationOnScroll
                  animateIn="animate__fadeInUp"
                  style={{ width: "100%", height: "280px" }}
                >
                  <Image
                    layout="fill"
                    objectFit="contain"
                    style={{ marginBottom: "20px" }}
                    src="https://storage.googleapis.com/cdl_website_assets/Carriers/batchLaptopMobile.png"
                    alt="shipruby"
                  />
                </AnimationOnScroll>
              </Col>
            </Row>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Title style={{ color: "white" }}>
                Real-time tracking, real results
              </Title>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description style={{ color: "white" }}>
                We’re the nation’s leading drayage partner, driving efficiency
                at every turn. From the right equipment ready to go, to
                real-time tracking and always-on technology, we’re here to get
                your goods there – without fail.
              </Description>
            </AnimationOnScroll>
            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <LearnMore
                  size="large"
                  type="primary"
                  onClick={() => (user ? null : router.push("/sign-up"))}
                >
                  SIGN UP FOR FREE
                </LearnMore>
              </AnimationOnScroll>
            </Row>
          </Col>
        </Row>
      </LeftContainer>
      <RightContainer>
        <Row justify="center" align="bottom">
          <Col xs={22} sm={20} md={15} lg={18} xl={18} xxl={15}>
            <Row justify="center">
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={15}>
                <AnimationOnScroll
                  animateIn="animate__fadeInUp"
                  style={{ height: 300, width: "100%" }}
                >
                  <Image
                    layout="fill"
                    style={{ marginTop: 3, marginBottom: 20 }}
                    objectFit="contain"
                    src="https://storage.googleapis.com/cdl_website_assets/Carriers/rubyleft.webp"
                    alt="rubyleftt"
                  />
                </AnimationOnScroll>
              </Col>
            </Row>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Title> Your load, your way </Title>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description>
                Select the date and price that works best for you and your
                business. Manage your load from booking to delivery without
                picking up the phone.
              </Description>
            </AnimationOnScroll>
            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <LearnMore
                  onClick={() => router.push("/quote")}
                  size="large"
                  type="primary"
                  style={{
                    borderColor: "#bea6da",
                    backgroundColor: "#bea6da",
                    color: "black",
                  }}
                >
                  GET AN INSTANT QUOTE
                </LearnMore>
              </AnimationOnScroll>
            </Row>
          </Col>
        </Row>
      </RightContainer>
    </Container>
  );
};

export default Trackingload;
