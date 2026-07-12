import { Col, Row } from "antd";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Button } from "antd";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";
import Image from "next/image";
const Container = styled.div`
  background-color: #e4e835;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding-block: 5rem;
  @media screen and (min-width: 1500px) {
    height: 105vh;
  }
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
const AskRuby = styled(Button)`
  background-color: #fa4515;
  border-color: #fa4515;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 1rem;
  height: 3rem;
  margin-top: 1rem;
  margin-inline: 1rem;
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
            <Title>Carriers: The power is in your hands</Title>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
            <Description>
              With clear, up-front pricing and visibility on the highest paying
              loads on the market success is in the palm of your hands. Welcome
              to the first one stop solution, bringing you every payment option
              worldwide in record time.
            </Description>
          </AnimationOnScroll>
          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
              <AskRuby
                size="large"
                type="primary"
                onClick={() => (user ? null : router.push("/sign-up"))}
              >
                SIGN UP NOW
              </AskRuby>
            </AnimationOnScroll>
          </Row>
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
              <Image
                height={400}
                width={400}
                objectFit="contain"
                src="https://storage.googleapis.com/cdl_website_assets/Carriers/forcarriers.webp"
                alt="forcarriers"
              />
            </AnimationOnScroll>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Header;
