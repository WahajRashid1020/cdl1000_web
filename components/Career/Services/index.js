import React from "react";
import { Col, Row } from "antd";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
const Container = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  @media screen and (min-width: 1024px) {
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
  background-color: #eedfce;
  &:hover {
    background-image: url("https://storage.googleapis.com/cdl_website_assets/career/shipperhov.png");
    background-repeat: no-repeat;
    background-size: cover;
    cursor: pointer;
  }
  @media screen and (max-width: 1024px) {
    padding-top:2.5rem;
    
  }
`;
const CenterContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: white;
  &:hover {
    background-image: url("https://storage.googleapis.com/cdl_website_assets/career/shipperhov.png");
    background-repeat: no-repeat;
    background-size: cover;
    cursor: pointer;
  }
  @media screen and (max-width: 1024px) {
    padding-top:2.5rem;
  }
`;

const RightContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #eedfce;
  &:hover {
    background-image: url("https://storage.googleapis.com/cdl_website_assets/career/shipperhov.png");
    background-repeat: no-repeat;
    background-size: cover;
    cursor: pointer;
  }
  @media screen and (max-width: 1024px) {
    padding-top:2.5rem;
    
  }
  /* padding-block: 5rem; */
`;

const Description = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 14pt;
  font-weight: 500;
  color: black;
  text-align: center;
`;

const Title = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: 25pt;
  font-weight: 700;
  margin-bottom: 5px;
  color: black;
  text-align: center;
`;

const Services = () => {
  return (
    <Container>
      <LeftContainer>
        <Row justify="center" align="bottom">
          <Col xs={20} sm={20} md={15} lg={15} xl={17} xxl={15}>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Title>Gear up for customer success</Title>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description>
                Our customers are what drive our business forwards, and are at
                the heart of everything we do. Every action and every decision
                should be geared towards delivering an incredible customer
                experience at every stage of their journey, because their
                success is our success.
              </Description>
            </AnimationOnScroll>
          </Col>
        </Row>
      </LeftContainer>
      <CenterContainer>
        <Row justify="center" align="bottom">
          <Col xs={20} sm={20} md={15} lg={15} xl={17} xxl={15}>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Title>Never stand still</Title>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description>
                In an industry (and a world) where things are constantly
                changing, we must be restless in our quest for optimization.
                Just because something works well doesn’t mean we can take our
                foot off the gas. Because true innovation doesn’t have a start
                or endpoint, it’s a continuous, ongoing process we must work at
                every day.
              </Description>
            </AnimationOnScroll>
          </Col>
        </Row>
      </CenterContainer>
      <RightContainer>
        <Row justify="center" align="bottom">
          <Col xs={20} sm={20} md={15} lg={15} xl={17} xxl={15}>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Title>Listen and learn</Title>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description>
                If we’re going to truly tackle the big supply chain challenges
                of today and tomorrow, we need have our eyes and ears open, and
                involve our customers and our carriers in the process. Through
                long-term relationships and open lines of communication, we
                consult with our community, asking them what they need and
                creating innovations that are driven by our people.
              </Description>
            </AnimationOnScroll>
          </Col>
        </Row>
      </RightContainer>
    </Container>
  );
};

export default Services;
