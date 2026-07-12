import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Row, Col, Button } from "antd";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";
import Image from "next/image";
const Container = styled.div`
  background-color: #fa4515;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-block: 5rem;
`;
const ImgTruckload = styled(Image)`
  @media screen and (max-width: 767px) {
    margin-top: 2rem;
  }
`;
const Title = styled.p`
  font-size: 53.9pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  color: white;
  text-align: center;
  margin-top: 2rem;
  margin-bottom: 4rem;
  @media screen and (max-width: 430px) {
    font-size: 35pt;
    line-height: 120%;
  }
`;
const Description = styled.p`
  font-size: 18pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 200;
  color: white;
  text-align: center;
  margin-block: 1rem;
  line-height: 120%;
  padding-inline: 10px;
  @media screen and (max-width: 430px) {
    margin-bottom: 2rem;
  }
`;
const SignUp = styled(Button)`
  background-color: #242424;
  border-color: #242424;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 4rem;
  height: 3rem;
  margin-top: 2rem;
`;
const TruckloadIdea = () => {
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
      <AnimationOnScroll animateIn="animate__fadeInUp">
        <Title>Ideas by the truckload</Title>
      </AnimationOnScroll>
      <Row justify="center" align="top">
        <Col xs={22} sm={22} md={6} lg={7} xl={7} xxl={7}>
          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <ImgTruckload
                objectFit="contain"
                width="100%"
                height="100px"
                src="https://storage.googleapis.com/cdl_website_assets/home/truckload1.png"
                alt="truckload"
              />
            </AnimationOnScroll>
          </Row>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Description style={{ paddingInline: "1.5rem" }}>
              We are restless innovators that thrive on tackling the challenges
              of logistics.
            </Description>
          </AnimationOnScroll>
        </Col>
        <Col xs={22} sm={22} md={6} lg={7} xl={7} xxl={7}>
          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <ImgTruckload
                objectFit="contain"
                width="100%"
                height="100px"
                src="https://storage.googleapis.com/cdl_website_assets/home/truckload2.png"
                alt="truckload2"
              />
            </AnimationOnScroll>
          </Row>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Description style={{ paddingInline: "1.5rem" }}>
              We put the right truck, on the right load, for the right price, at
              the right time.
            </Description>
          </AnimationOnScroll>
        </Col>
        <Col xs={22} sm={22} md={6} lg={7} xl={7} xxl={7}>
          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <ImgTruckload
                objectFit="contain"
                width="100%"
                height="100px"
                src="https://storage.googleapis.com/cdl_website_assets/home/truckload3.png"
                alt="truckload3"
              />
            </AnimationOnScroll>
          </Row>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Description style={{ paddingInline: "1.5rem" }}>
              We’re setting the standard for logistics thanks to our powerful
              technology.
            </Description>
          </AnimationOnScroll>
        </Col>
      </Row>
      <Row justify="center">
        <AnimationOnScroll animateIn="animate__fadeInUp">
          <SignUp
            type="primary"
            onClick={() => (user ? null : router.push("/sign-up"))}
          >
            SIGN UP
          </SignUp>
        </AnimationOnScroll>
      </Row>
    </Container>
  );
};

export default TruckloadIdea;
