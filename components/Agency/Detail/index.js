import React from "react";
import { Col, Row } from "antd";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";

const Container = styled.div`
  display: flex;
  ${(props) =>
    props.pos ? `flex-direction: row;` : `  flex-direction: row-reverse;`}

  justify-content: space-between;
  align-items: center;
  @media screen and (min-width: 932px) {
    height: 110vh;
  }
  @media screen and (min-width: 1723px) {
    height: 100vh;
  }

  @media screen and (max-width: 931px) {
    flex-wrap: wrap;
    flex-direction: column-reverse;
  }
`;

const LeftContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  ${(props) => ` background-color: ${props.bg};`}
  @media screen and (max-width: 450px) {
    padding-block: 2rem;
  }
`;
const RightContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  ${(props) => `   background-image: url(${props.img});`}

  background-repeat: no-repeat;
  background-size: cover;
  @media screen and (max-width: 931px) {
    height: 100vh;
  }
`;

const Description = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 18pt;
  font-weight: 200;
  line-height: 130%;
  color: black;
  text-align: center;
`;

const Title = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: 25pt;
  font-weight: 700;

  color: black;
  text-align: center;
`;

const Detail = () => {
  const router = useRouter();
  return [
    {
      title1: "New Customers",
      para1:
        "CDL 1000 gives you consistency with looking for new ways to drive productivity with business leads.",
      title2: "Existing Customers",
      para2:
        "Achieve more by offering more, including brokerage, container terminal management, dedicated fleet operations, and fulfillment services.",
      img: "https://storage.googleapis.com/cdl_website_assets/agency/agency1.jpg",
      bg: "#bea6da",
      pos: true,
    },
    {
      title1: "Unlimited Earning",
      para1:
        "Earn uncapped, competitive weekly gross revenue! Please take advantage of our wide network for business opportunities to grow.",
      title2: "Seamless Business",
      para2:
        "Earn uncapped, competitive weekly gross revenue! Please take advantage of our wide network for business opportunities to grow.",
      img: "https://storage.googleapis.com/cdl_website_assets/agency/Agency2.png",
      bg: "#fa4515",
      pos: false,
    },
    {
      title1: "Find Drivers",
      para1:
        "Perks of being part of a larger organization, find quality owner operator contract drivers that will enhance your fleet.",
      title2: "Expert Support",
      para2:
        "Ensure every challenge is handled as a team with CDL 1000 support 24/7.",
      img: "https://storage.googleapis.com/cdl_website_assets/agency/Agency3.png",
      bg: "#e4e835",
      pos: true,
    },
  ].map((item, index) => (
    <Container key={index} pos={item?.pos}>
      <LeftContainer bg={item?.bg}>
        <Row justify="center" align="middle">
          <Col xs={20} sm={20} md={15} lg={18} xl={17} xxl={15}>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Title style={{ color: item?.pos ? "black" : "white" }}>
                {item?.title1}
              </Title>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description style={{ color: item?.pos ? "black" : "white" }}>
                {item?.para1}
              </Description>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Title style={{ color: item?.pos ? "black" : "white" }}>
                {item?.title2}
              </Title>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description style={{ color: item?.pos ? "black" : "white" }}>
                {item?.para2}
              </Description>
            </AnimationOnScroll>
          </Col>
        </Row>
      </LeftContainer>
      <RightContainer img={item?.img}></RightContainer>
    </Container>
  ));
};

export default Detail;
