import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Row, Col, Button, Card } from "antd";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";
import Image from "next/image";
const Container = styled.div`
  background-color: #fa4515;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-block: 5rem;
`;

const Title = styled.p`
  font-size: 25pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  color: white;
  text-align: center;
  margin-top: 2rem;
  margin-bottom: 4rem;
  @media screen and (max-width: 430px) {
    font-size: 35pt;
    line-height: 120%;
  }
`;
const Description = styled.p`
  font-size: 16pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  color: black;
  text-align: center;
  margin-bottom: 1rem;
  line-height: 120%;
`;
const SignUp = styled(Button)`
  background-color: #242424;
  border-color: #242424;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 4rem;
  height: 3rem;
  margin-top: 2rem;
`;
const Bullet = styled.p`
  font-size: 12pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 300;
  text-align: start;
  margin-bottom: 0px;
  margin-left: 10px;
`;
const Arrow = styled(Image)``;
const Program = () => {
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
      <Row justify="center" align="top">
        <Col xs={22} sm={22} md={16} lg={16} xl={16} xxl={18}>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Title>
              CDL 1000 gives you consistency with looking for new ways to drive
              productivity. We are in this together! Your success is our top
              priority. Here is the value we bring to the table!
            </Title>
          </AnimationOnScroll>
        </Col>
      </Row>
      <Row justify="center" align="top">
        <Col xs={22} sm={22} md={15} lg={7} xl={7} xxl={7}>
          <Card>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description>Program</Description>
              <Description>We provide 85% of the gross revenue!</Description>
            </AnimationOnScroll>
            {[
              " Repo/Chassis Splits",
              "Storage",
              "Truck ORD unused",
              "Terminal Owned",
              "Leased equipment",
              " Overweight",
              "Overtime",
            ].map((item, index) => (
              <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                <Row style={{ paddingLeft: 20 }} justify="start" align="middle">
                  <Arrow
                    width={20}
                    height={20}
                    alt="arrow"
                    src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                  />
                  <Bullet>{item}</Bullet>
                </Row>
              </AnimationOnScroll>
            ))}
          </Card>
        </Col>
        <Col xs={22} sm={22} md={15} lg={7} xl={7} xxl={7}>
          <Card>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description>Support</Description>
              <Description>
                Get paid weekly with no more chargebacks!
              </Description>
            </AnimationOnScroll>
            {[
              "FREE driver-leads",
              "Safety and compliance",
              "We hold receivables",
              "Recruiting Assistance",
              "Support Assistance",
              "New Driver program",
              "EFS Cash advance",
            ].map((item, index) => (
              <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                <Row style={{ paddingLeft: 20 }} justify="start" align="middle">
                  <Arrow
                    width={20}
                    height={20}
                    alt="arrow"
                    src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                  />
                  <Bullet>{item}</Bullet>
                </Row>
              </AnimationOnScroll>
            ))}
          </Card>
        </Col>
        <Col xs={22} sm={22} md={15} lg={7} xl={7} xxl={7}>
          <Card>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description>Perks</Description>
              <Description style={{ marginInline: 20 }}>
                Be an agent with all the perks!
              </Description>
            </AnimationOnScroll>
            {[
              "Physical damage",
              "NTL Bobtail Insurance",
              "Tag Program",
              "Office phones",
              "Office landline",
              "Dash Camera",
              "ELD’s No cost",
            ].map((item, index) => (
              <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                <Row style={{ paddingLeft: 20 }} justify="start" align="middle">
                  <Arrow
                    width={20}
                    height={20}
                    alt="arrow"
                    src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                  />
                  <Bullet>{item}</Bullet>
                </Row>
              </AnimationOnScroll>
            ))}
          </Card>
        </Col>
      </Row>
      <Row justify="center">
        <AnimationOnScroll animateIn="animate__fadeInUp">
          <SignUp
            type="primary"
            onClick={() => (user ?null :  router.push("/sign-up"))}
          >
            SIGN UP
          </SignUp>
        </AnimationOnScroll>
      </Row>
    </Container>
  );
};

export default Program;
