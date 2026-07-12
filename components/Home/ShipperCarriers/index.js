import React from "react";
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
  @media screen and (min-width: 1052px) {
    height: 100vh;
  }
  @media screen and (max-width: 767px) {
    flex-wrap: wrap;
  }
`;
const LeftContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: bottom;
  background-color: #bea6da;
  padding-block: 5rem;
`;
const RightContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: bottom;
  background-color: #e4e835;
  padding-block: 5rem;
`;
const ShipperCarrierImg = styled(Image)`
  margin-bottom: 30px;
`;
const Description = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 18pt;
  font-weight: 200;

  color: black;
  text-align: center;
  @media (max-width: 1048px) and (min-width: 1055px) {
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    line-clamp: 4;
    -webkit-box-orient: vertical;
  }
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
`;
const ShipperCarriers = () => {
  const router = useRouter();
  return (
    <Container>
      <LeftContainer>
        <Row justify="center" align="middle">
          <Col xs={20} sm={20} md={18} lg={16} xl={17} xxl={15}>
            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <ShipperCarrierImg
                  objectFit="contain"
                  width="253px"
                  height="253px"
                  src="https://storage.googleapis.com/cdl_website_assets/home/forshippers.webp"
                  alt="forshippers"
                />
              </AnimationOnScroll>
            </Row>
            <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
              <Title> For Shippers </Title>
              <Description>
                Simplified solutions that keep your business moving. Use our
                portal to book, manage and track shipments live.
              </Description>
            </AnimationOnScroll>

            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <LearnMore
                  size="large"
                  type="primary"
                  onClick={() => router.push("/shippers")}
                >
                  LEARN MORE
                </LearnMore>
              </AnimationOnScroll>
            </Row>
          </Col>
        </Row>
      </LeftContainer>
      <RightContainer>
        <Row justify="center" align="middle">
          <Col xs={20} sm={20} md={17} lg={15} xl={16} xxl={15}>
            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <ShipperCarrierImg
                  objectFit="contain"
                  width="253px"
                  height="253px"
                  src="https://storage.googleapis.com/cdl_website_assets/home/forcarriers.webp"
                  alt="forcarriers"
                />
              </AnimationOnScroll>
            </Row>
            <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
              <Title> For Carriers </Title>
              <Description>
                Sign up to become a carrier, schedule your load and get paid -
                it couldn&apos;t be easier. Fill your schedule today.
              </Description>
            </AnimationOnScroll>
            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <LearnMore
                  size="large"
                  type="primary"
                  style={{
                    borderColor: "#fa4515",
                    backgroundColor: "#fa4515",
                    color: "white",
                  }}
                  onClick={() => router.push("/carriers")}
                >
                  LEARN MORE
                </LearnMore>
              </AnimationOnScroll>
            </Row>
          </Col>
        </Row>
      </RightContainer>
    </Container>
  );
};

export default ShipperCarriers;
