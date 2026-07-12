import { Col, Row } from "antd";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Button } from "antd";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";
const Container = styled.div`
  background-color: #fa4515;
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
  color: white;
`;
const Description = styled.p`
  font-size: 16pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 300;
  text-align: center;
  margin-block: 2rem;
  color: white;
`;
const AskRuby = styled(Button)`
  background-color: #e4e835;
  border-color: #e4e835;
  color: black;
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
      <Row justify="center" align="middle" style={{ marginTop: "5rem" }}>
        <Col xs={20} sm={20} md={20} lg={16} xl={16} xxl={8}>
          <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
            <Title>Why be an agent of CDL 1000?</Title>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
            <Description>
              With CDL 1000, take your Agency farther than you can imagine.
              Reach beyond your earning goals while working with Fortune 500
              customers. Our Agents are business owners that operate with us.
              Our customers receive a small business owner that in most cases,
              will have decades of experience and care about your business
              because the customer’s success is directly tied to their goals to
              grow their small business. This gives our customers a constant,
              direct point of contact that has seen the ups and downs of the
              industry and can find creative solutions to ensure that your load
              arrives on time every time. Running your own business is hard work
              – operate the way you want.
            </Description>
          </AnimationOnScroll>
          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
              <AskRuby
                size="large"
                type="primary"
                onClick={() => (user ? null: router.push("/sign-up") )}
              >
                SIGN UP FOR FREE
              </AskRuby>
            </AnimationOnScroll>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Header;
