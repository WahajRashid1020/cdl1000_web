import { Col, Row } from "antd";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Button } from "antd";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";

const Container = styled.div`
  background-image: url("https://storage.googleapis.com/cdl_website_assets/Shipper/batchbg.png");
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
const ImgMobile = styled.img`
  object-fit: contain;
  width: 100%;
  @media screen and (max-width: 767px) {
    display: none;
  }
`;
const ImgMobile2 = styled.img`
  object-fit: cover;
  width: 110%;
  @media screen and (min-width: 767px) {
    display: none;
  }
`;

const Description = styled.p`
  font-size: 16pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 200;
  text-align: start;
`;
const Title = styled.p`
  font-size: 20pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  text-align: start;
  margin-bottom: 1rem;
`;
const ComingSoon = styled(Button)`
  background-color: #e4e835;
  border-color: #e4e835;
  color: black;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 3rem;
  height: 3rem;
`;

const Batch = () => {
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
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Title>It’s better with Batch (COMING SOON)</Title>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Description>
              Meet Batch, the digital marketplace that allows you to list or bid
              on batches of shipments seamlessly, alleviating capacity issues,
              reducing waste, enhancing efficiency and increasing visibility.
            </Description>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Description>
              Forget the old, piecemeal way of working and say hello to a
              simplified supply chain. With an intuitive interface that’s
              accessible anytime, anywhere, Batch lightens the load on large
              scale projects, giving you total control in just a few clicks.
            </Description>
          </AnimationOnScroll>
          <Row justify="start">
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <ComingSoon
                size="large"
                type="primary"
                onClick={() => (user ? null : router.push("/sign-up"))}
              >
                SIGN UP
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
              <ImgMobile src="https://storage.googleapis.com/cdl_website_assets/Shipper/tech/batchLaptop.webp" alt="batchLaptop" />
              <ImgMobile2 src="https://storage.googleapis.com/cdl_website_assets/Carriers/batchLaptopMobile.png" alt="batchLaptopMobile" />
            </AnimationOnScroll>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Batch;
