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
const ImgLeft = styled(Image)`
  object-fit: contain;
  width: 100%;
`;
const Description = styled.p`
  font-size: 16pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 200;
  text-align: start;
  margin-block: 1rem;
`;
const Title = styled.p`
  font-size: 20pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  text-align: start;
  margin-bottom: 1rem;
`;
const Bullet = styled.p`
  font-size: 12pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 300;
  text-align: start;
  margin-bottom: 0px;
  margin-left: 10px;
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
  margin-top: 10px;
`;
const Arrow = styled(Image)``;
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
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Title>Lighten the load with RUBY</Title>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Description>
              Move over Alexa and get ready for Ruby, your new desktop digital
              assistant. Voice controlled and driven by powerful AI technology,
              to book a truck with Ruby, all you have to do is ask:
            </Description>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Row justify="start" align="middle">
            <Arrow
                    width={20}
                    height={20}
                    alt="arrow"
                    src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                  />              <Bullet>Simply tell Ruby your requirement</Bullet>
            </Row>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Row justify="start" align="middle" style={{ marginBlock: 10 }}>
            <Arrow
                    width={20}
                    height={20}
                    alt="arrow"
                    src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                  />              <Bullet>Ask for and confirm your price</Bullet>
            </Row>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Row justify="start" align="top">
            <Arrow
                    width={20}
                    height={20}
                    alt="arrow"
                    src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                  />              <Bullet style={{ width: "80%" }}>
                Then forget about your freight, safe in the knowledge that Ruby
                will keep you updated on its progress every step of the way
              </Bullet>
            </Row>
          </AnimationOnScroll>
          <Row justify="start">
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <AskRuby size="large" type="primary">
                ASK RUBY (Coming Soon)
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
                                objectFit="cover"

              width={520}
              height={520}
              src="https://storage.googleapis.com/cdl_website_assets/Carriers/rubyleft.webp" 
              alt="rubyleft"
              />
            </AnimationOnScroll>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Ruby;
