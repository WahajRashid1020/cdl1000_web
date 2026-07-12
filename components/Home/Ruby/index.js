import { Col, Row } from "antd";
import React from "react";
import styled from "styled-components";
import { Button } from "antd";
import { AnimationOnScroll } from "react-animation-on-scroll";
import Image from "next/image";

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
const ImgRuby = styled(Image)`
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
const Ruby = () => {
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
                objectFit="contain"
                width={200}
                height={200}
                src="https://storage.googleapis.com/cdl_website_assets/home/ruby.png"
                alt="ruby"
              />
            </AnimationOnScroll>
          </Row>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Description>
              RUBY is your digital AI assistant, here to lighten the load and
              provide solutions to simplify your logistics.
            </Description>
          </AnimationOnScroll>
          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <AskRuby size="large" type="primary">
                CHAT NOW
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
              <Image
                width={500}
                height={500}
                alt="rubyleft"
                src="https://storage.googleapis.com/cdl_website_assets/Carriers/rubyleft.webp"
                objectFit="contain"
              />
            </AnimationOnScroll>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Ruby;
