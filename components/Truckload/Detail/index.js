import React from "react";
import { Col, Row, Button } from "antd";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";

const Container = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  @media screen and (min-width: 768px) {
    height: 100vh;
  }
  @media screen and (max-width: 767px) {
    flex-wrap: wrap;
  }
`;

const LeftContainer = styled.div`
  @media screen and (max-width: 767px) {
    padding-block: 5rem;
  }
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #fa4515;
`;

const RightContainer = styled.div`
  @media screen and (min-width: 767px) {
    height: 100vh;
    width: 100vw;
  }
  @media screen and (max-width: 414px) {
    display: none;
  }
  background-size: cover;
  background-image: url("https://storage.googleapis.com/cdl_website_assets/Shipper/drayage/blueTruck.jpeg");
  background-position: center;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const RightContainerMobile = styled.div`
  @media screen and (min-width: 767px) {
    display: none;
  }
  height: 50vh;
  width: 100vw;
  background-size: cover;
  background-image: url("https://storage.googleapis.com/cdl_website_assets/Shipper/drayage/blueTruck.jpeg");
  background-position: center;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Description = styled.p`
  @media screen and (max-width: 1078px) {
    font-size: 10pt;
  }
  font-family: "Montserrat", sans-serif;
  font-size: 18pt;
  font-weight: 200;
  color: white;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 40pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  text-align: center;
  margin-block: 2rem;
  color: white;
  @media screen and (max-width: 450px) {
    font-size: 36pt;
  }
`;

const Detail = () => {
  const router = useRouter();
  return (
    <Container>
      <Row
        xs={{ order: 1, span: 24 }}
        sm={{ order: 1, span: 24 }}
        md={{ order: 1, span: 16 }}
        lg={{ order: 1, span: 10 }}
        xl={{ order: 1, span: 11 }}
        xxl={{ order: 1, span: 11 }}
        flex={1}
      >
        <Row justify="center">
          <RightContainerMobile></RightContainerMobile>
        </Row>
      </Row>
      <LeftContainer>
        <Row justify="center" align="middle">
          <Col
            xs={{ order: 2, span: 20 }}
            sm={{ order: 2, span: 20 }}
            md={{ order: 2, span: 18 }}
            lg={{ order: 2, span: 18 }}
            xl={{ order: 2, span: 18 }}
            xxl={{ order: 2, span: 16 }}
          >
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Title>Truckload marketplace</Title>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description>
                Utilizing augmented and artificial intelligence to predict
                capacity and create rate forecasting, we make a meaningful
                difference for our customers with reliable solutions
              </Description>
            </AnimationOnScroll>
          </Col>
        </Row>
      </LeftContainer>
      <Col
        xs={{ order: 1, span: 24 }}
        sm={{ order: 1, span: 24 }}
        md={{ order: 1, span: 10 }}
        lg={{ order: 1, span: 10 }}
        xl={{ order: 1, span: 11 }}
        xxl={{ order: 1, span: 11 }}
        flex={1}
      >
        <Row justify="center">
          <RightContainer></RightContainer>
        </Row>
      </Col>
    </Container>
  );
};

export default Detail;
