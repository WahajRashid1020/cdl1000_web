import { Col, Row } from "antd";
import React from "react";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
const Container = styled.div`
  background-color: #fa4515;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding-block: 5rem;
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
  color: white;
`;
const Description = styled.p`
  font-size: 16pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 300;
  text-align: start;
  margin-block: 2rem;
  color: white;
`;

const Header = () => {
  return (
    <Container>
      <Row justify="center" align="middle">
        <Col xs={20} sm={20} md={20} lg={22} xl={22} xxl={22}>
          <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
            <Title>CDL 1000 Business Ethics</Title>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
            <Description>
              Here at CDL 1000, our business ethics set a high moral guideline
              that influences how our company serves our customers, brand
              partnerships, vendors, and most importantly our employees. Our
              business ethics are based upon our individual ethics and how we
              run our day-to-day organizational procedures, systems, and team
              camaraderie.
            </Description>
          </AnimationOnScroll>
        </Col>
      </Row>
    </Container>
  );
};

export default Header;
