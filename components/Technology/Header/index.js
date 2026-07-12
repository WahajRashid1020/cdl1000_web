import { Col, Row } from "antd";
import React from "react";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";
const Container = styled.div`
  background-image: url("https://storage.googleapis.com/cdl_website_assets/Shipper/drayage/drayageHeader.png");
  background-repeat: repeat;
  background-size: cover;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding-block: 5rem;
  @media screen and (min-width: 1500px) {
    height: 105vh;
  }
  @media screen and (max-width: 450px) {
    background-image: url("https://storage.googleapis.com/cdl_website_assets/Shipper/drayage/blogsHeaderMB.png");
    padding-bottom: 5rem;
  }
`;
const ImgLeft = styled.img`
  object-fit: contain;
  width: 80%;
  filter: invert();
`;
const Title = styled.h1`
  font-size: 40pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  text-align: center;
  margin-block: 2rem;
  @media screen and (max-width: 450px) {
    font-size: 36pt;
  }
`;
const Description = styled.p`
  font-size: 16pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 300;
  text-align: center;
  margin-block: 2rem;
`;

const Header = () => {
  const router = useRouter();
  return (
    <Container>
      <Row justify="space-evenly" align="middle" style={{ marginTop: "5rem" }}>
        <Col
          xs={{ order: 2, span: 22 }}
          sm={{ order: 2, span: 20 }}
          md={{ order: 2, span: 10 }}
          lg={{ order: 2, span: 10 }}
          xl={{ order: 2, span: 10 }}
          xxl={{ order: 2, span: 8 }}
          flex={1}
        >
          <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
            <Title>Technology: Restless innovators</Title>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
            <Description>
              Our industry never stands still, so neither do we. We are restless
              innovators that thrive on tackling the challenges of logistics.
              Our solutions harness artificial and augmented intelligence to
              drive an affordable, simple and efficient service. Take a look at
              some of our latest innovations.
            </Description>
          </AnimationOnScroll>
        </Col>
        <Col
          xs={{ order: 1, span: 16 }}
          sm={{ order: 1, span: 16 }}
          md={{ order: 1, span: 10 }}
          lg={{ order: 1, span: 10 }}
          xl={{ order: 1, span: 8 }}
          xxl={{ order: 1, span: 8 }}
          flex={2}
        >
          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
              <ImgLeft
                src="https://storage.googleapis.com/cdl_website_assets/Shipper/serviceRuby.png"
                alt="serviceRuby"
              />
            </AnimationOnScroll>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Header;
