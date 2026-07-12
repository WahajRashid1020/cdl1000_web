import { Col, Row } from "antd";
import React, { useEffect, useState } from "react";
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
  color: black;
`;
const Description = styled.p`
  font-size: 16pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 300;
  text-align: center;
  margin-block: 2rem;
  color: black;
`;
const AskRuby = styled(Button)`
  background-color: #fa4515;
  border-color: #fa4515;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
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
      <Row justify="center" align="middle" style={{ marginTop: "5rem" }}>
        <Col xs={20} sm={20} md={20} lg={16} xl={16} xxl={8}>
          <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
            <Title>
              JOIN A TEAM THAT IS PAVING THE WAY TO A SMARTER FUTURE
            </Title>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
            <Description>
              We exist to put the right truck, on the right load, for the right
              price, at the right time; driving efficiency and reducing waste.
              There’s a reason we’re trusted by the largest fortune 100
              companies and our people are at the core of our success.
            </Description>
            <Description>
              Join us to help create a logistics company of the future. As we
              look to rapidly grow we are looking for customer-focussed talent
              that can support our vision.
            </Description>
          </AnimationOnScroll>

          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
              <AskRuby
                size="large"
                type="primary"
                target="_blank"
                href="https://jobs.lever.co/cdl1000"
              >
                VIEW JOB OPENINGS
              </AskRuby>
            </AnimationOnScroll>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Header;
