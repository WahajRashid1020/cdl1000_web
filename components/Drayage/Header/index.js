import React, { useState, useEffect } from "react";
import { Col, Row, Button } from "antd";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";
import Image from "next/image";
const Container = styled.div`
  background-image: url("https://storage.googleapis.com/cdl_website_assets/Shipper/drayage/drayageHeader.png");
  background-repeat: repeat;
  background-size: cover;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0rem;

  @media screen and (min-width: 767px) {
    height: 100vh;
  }
  @media screen and (max-width: 766px) {
    flex-wrap: wrap;
  }
  @media screen and (max-width: 450px) {
    background-image: url("https://storage.googleapis.com/cdl_website_assets/Shipper/drayage/blogsHeaderMB.png");
    padding-bottom: 5rem;
  }
`;
const LeftContainer = styled.div`
  width: 100vw;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 5rem;
`;
const RightContainer = styled.div`
  @media screen and (max-width: 767px) {
    margin-top: 3rem;
    padding-block: 0rem;
  }
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding-block: 5rem;
  margin-top: 5rem;
`;
const DrayageLogo = styled.img`
  @media screen and (max-width: 414px) {
    height: 60vh;
    width: 60vw;
  }
  object-fit: contain;
  height: 40vh;
  width: 40vw;
`;

const Description = styled.p`
  @media screen and (max-width: 933px) {
    font-size: 10pt;
  }

  font-family: "Montserrat", sans-serif;
  font-size: 14pt;
  font-weight: 400;
  color: black;
  text-align: center;
`;

const SmallTitle = styled.h3`
  @media screen and (max-width: 933px) {
    font-size: 10pt;
    margin-bottom: 0rem;
  }

  @media screen and (max-width: 414px) {
    margin-bottom: 0rem;
  }
  font-family: "Montserrat", sans-serif;
  font-size: 14pt;
  font-weight: 700;
  color: black;
  text-align: center;
  margin-bottom: -1rem;
`;

const Title = styled.h1`
  @media screen and (max-width: 933px) {
    font-size: 25pt;
  }

  font-family: "Montserrat", sans-serif;
  font-size: 35pt;
  font-weight: 700;
  color: black;
  text-align: center;
`;

const GetAQuote = styled(Button)`
  @media screen and (max-width: 767px) {
    margin-bottom: 2rem;
    margin-right: 0px;
  }
  @media screen and (min-width: 768px) {
    margin-bottom: 2rem;
  }
  background-color: #e4e734;
  border-color: #e4e734;
  color: black;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 500;
  padding-inline: 1rem;
  margin-right: 30px;
`;

const SignUp = styled(Button)`
  background-color: #fa4415;
  border-color: none;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 500;
  padding-inline: 1rem;
`;

const Header = () => {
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
        <Row justify="center" align="middle">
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
              <AnimationOnScroll
                animateIn="animate__fadeInUp"
                initiallyVisible
               
              >
                <DrayageLogo
                
                  objectFit="contain"
                  alt="drayagelogo"
                  src="https://storage.googleapis.com/cdl_website_assets/Shipper/drayage/drayageLogo.png"
                
                />
              </AnimationOnScroll>
            </Row>
          </Col>
        </Row>
      </LeftContainer>
      <RightContainer>
        <Row justify="center" align="middle">
          <Col
            xs={{ order: 1, span: 22 }}
            sm={{ order: 1, span: 20 }}
            md={{ order: 1, span: 18 }}
            lg={{ order: 1, span: 20 }}
            xl={{ order: 1, span: 18 }}
            xxl={{ order: 1, span: 14 }}
          >
            <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
              <SmallTitle> Drayage </SmallTitle>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
              <Title> The most important part of the journey </Title>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
              <Description>
                We’re the nation’s leading drayage partner, driving efficiency
                at every turn. From the right equipment ready to go, to
                real-time tracking and always-on technology, we’re here to get
                your goods there – without fail.
              </Description>
            </AnimationOnScroll>
            <Row justify="center" style={{ marginTop: "3rem" }}>
              <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
                <GetAQuote
                  size="large"
                  type="primary"
                  onClick={() => router.push("/quote")}
                >
                  GET A QUOTE
                </GetAQuote>
              </AnimationOnScroll>
              <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
                <SignUp
                  size="large"
                  type="primary"
                  onClick={() => (user ? null : router.push("/sign-up"))}
                >
                  SIGN UP FOR FREE
                </SignUp>
              </AnimationOnScroll>
            </Row>
          </Col>
        </Row>
      </RightContainer>
    </Container>
  );
};

export default Header;
