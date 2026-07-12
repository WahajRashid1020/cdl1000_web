import React, { useState, useEffect } from "react";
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
  font-size: 12pt;
  font-weight: 200;
  color: white;
  text-align: start;
`;

const DescriptionBold = styled.p`
  @media screen and (max-width: 1078px) {
    font-size: 10pt;
  }
  font-family: "Montserrat", sans-serif;
  font-size: 12pt;
  font-weight: 700;
  color: white;
  text-align: start;
`;

const GetAQuote = styled(Button)`
  @media screen and (max-width: 767px) {
    margin-bottom: 2rem;
    margin-left: 55px;
  }
  @media screen and (min-width: 768px) {
    margin-bottom: 2rem;
    margin-right: 30px;
  }
  background-color: #e4e734;
  border-color: #e4e734;
  color: black;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 2rem;
  height: 3rem;
  margin-right: 30px;
`;

const SignUp = styled(Button)`
  @media screen and (max-width: 767px) {
    margin-left: 1rem;
  }
  background-color: transparent;
  border-color: white;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 3rem;
  height: 3rem;
`;

const Detail = () => {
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
              <Description>
                Everything we do is designed around ease, efficiency and driving
                down costs. We’ll help get your containers in and out of ports
                and rail yards without any delays. Even during their busiest
                times.
              </Description>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description>
                Our experience, coordination and equipment come together to
                create a seamless and efficient drayage process, from beginning
                to end – made even smoother by the strong relationships we’ve
                forged with port and rail yard operators over the years.
              </Description>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <DescriptionBold>
                From a single load to any number you send our way, we’ll get
                your freight where it needs to be, no matter the obstacle.
              </DescriptionBold>
            </AnimationOnScroll>
            <Row style={{ marginTop: "3rem" }} justify="start" align="middle">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <GetAQuote
                  size="large"
                  type="primary"
                  onClick={() => router.push("/quote")}
                >
                  GET A QUOTE
                </GetAQuote>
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
