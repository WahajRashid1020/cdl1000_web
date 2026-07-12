import React from "react";
import { Col, Row } from "antd";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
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
  align-items: center;
  background-color: #fa4515;
`;
const RightContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #bea6da;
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

const HasslePayment = () => {
  return (
    <Container>
      <LeftContainer>
        <Row justify="center" align="middle">
          <Col xs={22} sm={20} md={15} lg={18} xl={17} xxl={15}>
            <Row justify="center">
              <Col xs={24} sm={24} md={15} lg={18} xl={17} xxl={15}>
                <AnimationOnScroll
                  animateIn="animate__fadeInUp"
                  style={{ height: 280, width: "100%" }}
                >
                  <Image
                    layout="fill"
                    objectFit="contain"
                    style={{ marginBottom: 20 }}
                    src="https://storage.googleapis.com/cdl_website_assets/Carriers/batchLaptopMobile.png"
                    alt="batch laptop"
                  />
                </AnimationOnScroll>
              </Col>
            </Row>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Title style={{ color: "white" }}>Hassle-free</Title>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description style={{ color: "white" }}>
                With CDL 1000 you have total control. Sign up for free, book the
                loads you want and get paid. It’s that easy!
              </Description>
            </AnimationOnScroll>
          </Col>
        </Row>
      </LeftContainer>
      <RightContainer>
        <Row justify="center" align="middle">
          <Col xs={22} sm={20} md={15} lg={18} xl={18} xxl={15}>
            <Row justify="center">
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={15}>
                <Row justify="center">
                  <AnimationOnScroll
                    animateIn="animate__fadeInUp"
                    style={{ height: 300, width: "100%" }}
                  >
                    <Image
                      layout="fill"
                      style={{ marginTop: 3, marginBottom: 20 }}
                      objectFit="contain"
                      src="https://storage.googleapis.com/cdl_website_assets/Carriers/rubyleft.webp"
                      alt="rubyleft"
                    />
                  </AnimationOnScroll>
                </Row>
              </Col>
            </Row>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Title> Fast Payment Processing</Title>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description>
                CDL1000 guarantees payments via direct deposit, wire transfer,
                and now cryptocurrency. You can opt between payments within
                24-72 hours of delivery or automated weekly payments.
              </Description>
            </AnimationOnScroll>
          </Col>
        </Row>
      </RightContainer>
    </Container>
  );
};

export default HasslePayment;
