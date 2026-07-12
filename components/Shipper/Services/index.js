import React from "react";
import { Col, Row, Button } from "antd";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";
import Image from "next/image";

const Container = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  @media screen and (min-width: 1024px) {
    height: 130vh;
  }
  @media screen and (min-width: 1900px) {
    height: 110vh;
  }
  @media screen and (min-width: 2300px) {
    height: 100vh;
  }
  @media screen and (min-width: 2500px) {
    height: 80vh;
  }
  @media screen and (max-width: 1024px) {
    flex-wrap: wrap;
  }
`;

const LeftContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: bottom;
  background-color: #eedfce;
  &:hover {
    background-image: url("https://storage.googleapis.com/cdl_website_assets/career/shipperhov.png");
    background-repeat: no-repeat;
    background-size: cover;
    cursor: pointer;
  }
`;
const CenterContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: bottom;
  background-color: white;
  &:hover {
    background-image: url("https://storage.googleapis.com/cdl_website_assets/career/shipperhov.png");
    background-repeat: no-repeat;
    background-size: cover;
    cursor: pointer;
  }
`;

const RightContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: bottom;
  background-color: #eedfce;
  &:hover {
    background-image: url("https://storage.googleapis.com/cdl_website_assets/career/shipperhov.png");
    background-repeat: no-repeat;
    background-size: cover;
    cursor: pointer;
  }
`;

const ServicesImg = styled.img`
  object-fit: contain;
  margin: 30px 0px;
`;
const Description = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 14pt;
  font-weight: 500;
  color: black;
  text-align: center;
`;

const Title = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: 25pt;
  font-weight: 700;
  margin-bottom: 5px;
  color: black;
  text-align: center;
`;
const More = styled.div`
  font-size: 14pt;
  flex: 30%;
  font-weight: 700;
`;
const ArrowImg = styled.img`
  object-fit: contain;
`;
const Services = () => {
  const router = useRouter();
  return (
    <Container>
      <LeftContainer>
        <Row justify="center" align="bottom">
          <Col xs={20} sm={20} md={15} lg={15} xl={17} xxl={15}>
            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <Image
                  src="https://storage.googleapis.com/cdl_website_assets/Shipper/serviceDrayage.png"
                  objectFit="contain"
                  width={136}
                  height={152}
                  style={{ margin: "30px 0px" }}
                  alt="servicedrayage"
                />
              </AnimationOnScroll>
            </Row>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Title> Drayage</Title>

              <Description style={{ fontSize: "16pt" }}>
                Your go-to for moving goods
              </Description>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description>
                Don’t put up with port delays or peak season railyard problems.
                Choose a drayage partner who will get your shipments where they
                need to be… without fail. Our vast experience and always-on
                technology means no freight gets left behind.
              </Description>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Row
                justify="center"
                align="middle"
                style={{ marginTop: "10rem", marginBottom: "8rem" }}
              >
                <Col xs={10} sm={6} md={8} lg={14} xl={12} xxl={10}>
                  <More onClick={() => router.push("/drayage")}>
                    Find out More
                  </More>
                </Col>
                <Col xs={6} sm={4} md={4} lg={8} xl={4} xxl={6}>
                  <ArrowImg src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png" alt="arrow"/>
                </Col>
              </Row>
            </AnimationOnScroll>
          </Col>
        </Row>
      </LeftContainer>
      <CenterContainer>
        <Row justify="center" align="bottom">
          <Col xs={20} sm={20} md={15} lg={15} xl={17} xxl={15}>
            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <ServicesImg
                  src="https://storage.googleapis.com/cdl_website_assets/Shipper/serviceTruckload.png"
                  objectFit="contain"
                  width={150}
                  height={150}
                  style={{ margin: "30px 0px" }}
                  alt="servicetruckload"
                />
              </AnimationOnScroll>
            </Row>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Title> Truckload</Title>
              <Description style={{ fontSize: "16pt" }}>
                Loads more efficient with AI
              </Description>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description>
                We’ll make sure the right load goes on the most efficient truck.
                Our artificial and augmented intelligence predict capacity –
                increasing loaded ratios from 50% to over 80%. Truckload’s AI
                provides a more accessible and more affordable option for volume
                export customers.
              </Description>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Row
                justify="center"
                align="middle"
                style={{ marginTop: "8rem", marginBottom: "8rem" }}
              >
                <Col xs={10} sm={6} md={8} lg={14} xl={12} xxl={10}>
                  <More onClick={() => router.push("/truckload")}>
                    Find out More
                  </More>
                </Col>
                <Col xs={6} sm={4} md={4} lg={8} xl={4} xxl={6}>
                  <ArrowImg src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png" alt="arrow" />
                </Col>
              </Row>
            </AnimationOnScroll>
          </Col>
        </Row>
      </CenterContainer>
      <RightContainer>
        <Row justify="center" align="bottom">
          <Col xs={20} sm={20} md={15} lg={15} xl={17} xxl={15}>
            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <ServicesImg
                  src="https://storage.googleapis.com/cdl_website_assets/Shipper/serviceRuby.png"
                  objectFit="contain"
                  width={136}
                  height={150}
                  style={{ margin: "30px 0px" }}
                  alt="serviceruby"
                />
              </AnimationOnScroll>
            </Row>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Title> Technology</Title>
              <Description style={{ fontSize: "16pt" }}>
                At the heart of every shipment
              </Description>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Description>
                We’re constantly innovating and inventing new technology to help
                our customers. <u style={{ fontWeight: "bolder" }}>Meet RUBY</u>
                , your personal AI assistant – ask her anything. And look out
                for Batch – our new digital platform to enhance efficiency and
                visibility – coming soon.
              </Description>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Row
                justify="center"
                align="middle"
                style={{ marginTop: "10rem", marginBottom: "8rem" }}
              >
                <Col xs={10} sm={6} md={8} lg={14} xl={12} xxl={10}>
                  <More onClick={() => router.push("/technology")}>
                    Find out More
                  </More>
                </Col>
                <Col xs={6} sm={4} md={4} lg={8} xl={4} xxl={6}>
                  <ArrowImg src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png" alt="arrow" />
                </Col>
              </Row>
            </AnimationOnScroll>
          </Col>
        </Row>
      </RightContainer>
    </Container>
  );
};

export default Services;
