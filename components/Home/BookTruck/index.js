import React from "react";
import { Col, Row, Button, Card } from "antd";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";

const Container = styled.div`
  background-image: url("https://storage.googleapis.com/cdl_website_assets/home/booktruckBG.png");
  background-repeat: no-repeat;
  background-size: cover;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding-block: 5rem;
  @media screen and (min-width: 1480px) {
    height: 80vh;
  }
`;
const Title = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 48pt;
  font-weight: 700;
  color: black;
  text-align: center;
  line-height: 100%;
  margin-bottom: 0px;
  @media screen and (max-width: 430px) {
    font-size: 35pt;
  }
`;

const Description = styled.p`
  font-size: 18pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 100;
  text-align: center;
  padding-block: 0.5rem;
  padding-inline: 1rem;
`;

const Quote = styled(Button)`
  background-color: black;
  border-color: black;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 1.5rem;
  height: 3rem;
`;
const CardContainer = styled(Card)`
  padding: 2rem 1rem;
  @media screen and (min-width: 436px) {
    padding: 1rem 4rem 1rem 4rem;
  }
`;

const BookTruck = () => {
  const router = useRouter();
  return (
    <Container>
      <Row justify="center" align="center">
        <Col xs={22} sm={22} md={22} lg={22} xl={18} xxl={18}>
          <CardContainer>
            <Row justify="center" align="center">
              <Col xs={24} sm={24} md={12} lg={20} xl={18}>
                <AnimationOnScroll animateIn="animate__fadeInUp">
                  <Title>Book your truck in one click</Title>
                </AnimationOnScroll>
              </Col>
            </Row>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description>
                With our seamless pricing structure, in just a few easy steps
                you can calculate your price, list your load, and reserve
                freight in seconds.
                <br />
                It&apos;s as easy as that.
              </Description>
            </AnimationOnScroll>
            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <Quote
                  size="large"
                  type="primary"
                  onClick={() => router.push("/quote")}
                >
                  GET AN INSTANT QUOTE
                </Quote>
              </AnimationOnScroll>
            </Row>
          </CardContainer>
        </Col>
      </Row>
    </Container>
  );
};

export default BookTruck;
