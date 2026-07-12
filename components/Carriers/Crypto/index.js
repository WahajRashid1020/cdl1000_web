import { Col, Row, Card } from "antd";
import React from "react";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";

const Container = styled.div`
  background-image: url("https://storage.googleapis.com/cdl_website_assets/home/liftingbg.png");
  background-repeat: no-repeat;
  background-size: cover;
  padding-block: 5rem;
`;
const Title = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 35pt;
  font-weight: 700;
  color: black;
  text-align: center;
  margin-bottom: 0px;
`;
const Description = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 18pt;
  font-weight: 300;
  color: black;
  text-align: center;
  margin-bottom: 0px;
`;
const CardContainer = styled(Card)`
  padding: 2rem 1rem;
  @media screen and (min-width: 436px) {
    padding: 1rem 4rem 1rem 4rem;
  }
`;
const Crypto = () => {
  const router = useRouter();
  return (
    <Container>
      <Row justify="center" align="center">
        <Col xs={22} sm={22} md={22} lg={22} xl={18} xxl={18}>
          <CardContainer>
            <Row justify="center" align="middle">
              <Col sm={22} xs={22} md={18} lg={20} xl={20} xxl={14}>
                <AnimationOnScroll animateIn="animate__fadeInUp">
                  <Title>Coming Soon: Crypto Payments</Title>
                </AnimationOnScroll>
                <AnimationOnScroll animateIn="animate__fadeInUp">
                  <Description>
                    Fast Payment Processing. Guaranteed payments via direct
                    deposit, wire transfer and cryptocurrency. Opt between
                    payments within 24-72 hours of delivery or automated weekly
                    payments.
                  </Description>
                </AnimationOnScroll>
              </Col>
            </Row>
          </CardContainer>
        </Col>
      </Row>
    </Container>
  );
};

export default Crypto;
