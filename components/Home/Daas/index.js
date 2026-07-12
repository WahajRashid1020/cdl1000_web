import { Col, Row } from "antd";
import React from "react";
import styled from "styled-components";
import { Button } from "antd";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";
const Container = styled.div`
  background-color: #e4e835;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding-block: 5rem;
  @media screen and (min-width: 768px) {
    height: 100vh;
  }
`;
const ImgLeft = styled.img`
  object-fit: contain;
  width: 100%;
`;
const ImgRuby = styled.img`
  object-fit: contain;
  @media screen and (max-width: 767px) {
    margin-top: 2rem;
  }
`;
const Description = styled.p`
  font-size: 18.89pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 200;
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
  padding-inline: 3rem;
  height: 3rem;
`;
const Daas = () => {
  const router = useRouter();
  return (
    <Container>
      <Row justify="space-around" align="middle">
        <Col
          xs={{ order: 2, span: 20 }}
          sm={{ order: 2, span: 20 }}
          md={{ order: 2, span: 10 }}
          lg={{ order: 2, span: 8 }}
          xl={{ order: 2, span: 8 }}
          xxl={{ order: 2, span: 6 }}
          flex={1}
        >
          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <ImgRuby
                src="https://storage.googleapis.com/cdl_website_assets/home/Volatiles3.png"
                alt="Volatiles3"
              />
            </AnimationOnScroll>
          </Row>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Description>
              We&apos;re the nation&apos;s leading DaaS partner, driving
              efficiency at every turn. From the right equipment ready to go, to
              real-time tracking and always-on technology, we&apos;re here to
              get your goods there – without fail.
            </Description>
          </AnimationOnScroll>
          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <AskRuby
                size="large"
                type="primary"
                onClick={() => router.push("/quote")}
              >
                GET A QUOTE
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
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <ImgLeft
                src="https://storage.googleapis.com/cdl_website_assets/home/daas-right.svg"
                alt="daas-right"
              />
            </AnimationOnScroll>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Daas;
