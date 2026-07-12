import { Col, Row } from "antd";
import React from "react";
import styled from "styled-components";
import { Button } from "antd";
import { AnimationOnScroll } from "react-animation-on-scroll";
import Image from "next/image";
const Container = styled.div`
  background-image: url("https://storage.googleapis.com/cdl_website_assets/home/batchbg.png");
  background-repeat: repeat;
  background-size: cover;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding-block: 5rem;
  @media screen and (min-width: 767px) {
    height: 100vh;
  }
`;
const ImgMobile = styled(Image)`
  @media screen and (max-width: 767px) {
    display: none;
  }
`;

const ImgBatch = styled(Image)`
  @media screen and (max-width: 767px) {
    padding-top: 2rem;
  }
`;
const Description = styled.p`
  font-size: 18.89pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 200;
  text-align: center;
  padding-block: 2rem;
`;
const ComingSoon = styled(Button)`
  background-color: #e4e835;
  border-color: #e4e835;
  color: black;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 2rem;
  height: 3rem;
`;

const Batch = () => {
  return (
    <Container>
      <Row justify={"space-around"} align="middle">
        <Col
          xs={{ order: 2, span: 22 }}
          sm={{ order: 2, span: 22 }}
          md={{ order: 1, span: 10 }}
          lg={{ order: 1, span: 10 }}
          xl={{ order: 1, span: 10 }}
          xxl={{ order: 1, span: 6 }}
          flex={1}
        >
          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <ImgBatch
                objectFit="contain"
                width={200}
                height={200}
                src="https://storage.googleapis.com/cdl_website_assets/home/batch.png"
                alt="batch"
              />
            </AnimationOnScroll>
          </Row>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Description>
              With an intuitive interface that’s accessible anytime, anywhere,
              Batch lightens the load on large scale projects, giving you total
              control in just a few clicks. Get on the list today.
            </Description>
          </AnimationOnScroll>

          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <ComingSoon size="large" type="primary">
                COMING SOON!
              </ComingSoon>
            </AnimationOnScroll>
          </Row>
        </Col>
        <Col
          xs={{ order: 1, span: 24 }}
          sm={{ order: 1, span: 24 }}
          md={{ order: 2, span: 12 }}
          lg={{ order: 2, span: 10 }}
          xl={{ order: 2, span: 10 }}
          xxl={{ order: 2, span: 10 }}
          flex={2}
        >
          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <ImgMobile
                objectFit="contain"
                width={500}
                height={500}
                // src="https://storage.googleapis.com/cdl_website_assets/home/batchLaptop.webp"
                src="/static/Laptop-3.png"
                alt="batchLaptop"
              />
            </AnimationOnScroll>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Batch;
