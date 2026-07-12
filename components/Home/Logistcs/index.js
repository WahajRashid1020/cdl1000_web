import { Col, Row, Button } from "antd";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import styled from "styled-components";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { SwiperButtonNext } from "../../../common/SwiperButtonNext";
import { SwiperButtonPrev } from "../../../common/SwiperButtonPrev";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";
import Image from "next/image";
const Container = styled.div`
  background-image: url("https://storage.googleapis.com/cdl_website_assets/home/logisticsbg.png");
  background-repeat: repeat;
  background-size: cover;
  display: flex;
  flex-direction: column;
  padding-block: 5rem;
  @media screen and (max-width: 830px) {
    background-image: none;
    background-color: #fa4415;
  }
  @media screen and (max-width: 1010px) {
    background-image: none;
    background-color: #fa4415;
  }
`;
const Title = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: 48pt;
  font-weight: 700;
  text-align: center;
  color: white;
  padding-top: 5rem;
  @media screen and (max-width: 450px) {
    font-size: 35pt;
  }
`;
const ContainerWeb = styled.div`
  @media screen and (max-width: 770px) {
    display: none;
  }
`;
const ContainerMobile = styled.div`
  @media screen and (min-width: 770px) {
    display: none;
  }
`;
const Description = styled.p`
  font-size: 18pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 200;
  text-align: center;
  color: white;
  line-height: normal;
  margin-bottom: 5rem;
`;
const SignUp = styled(Button)`
  margin-top: 2rem;
  background-color: #e4e734;
  border-color: none;
  color: black;
  font-size: 18pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 1.5rem;
  height: 4rem;
`;
const data = [
  {
    image:
      "https://storage.googleapis.com/cdl_website_assets/home/logisticdrayageapp.png",
    width: "163px",
    height: "154px",
  },
  {
    image:
      "https://storage.googleapis.com/cdl_website_assets/home/logistictruckapp.png",
    width: "203px",
    height: "154px",
  },
  {
    image:
      "https://storage.googleapis.com/cdl_website_assets/home/logisticbatchapp.png",
    width: "163px",
    height: "154px",
  },

  {
    image:
      "https://storage.googleapis.com/cdl_website_assets/home/logisticrubyapp.png",
    width: "163px",
    height: "154px",
  },
];

const Logistics = () => {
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
      <Row justify="center" align="middle">
        <Col xs={18} sm={18} md={16} lg={16} xl={15}>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Title>LOGISTICS UNLIMITED</Title>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Description>
              For a single load to something far more complex, we offer
              comprehensive freight solutions driving efficiency and reducing
              waste. We solve your big supply chain challenges. No matter the
              size of your business, no matter the size of your challenge,
              we&apos;re here to help you hit the road.
            </Description>
          </AnimationOnScroll>
        </Col>
      </Row>
      <ContainerWeb>
        <Row justify="center" align="middle">
          <Col xs={22} sm={22} md={6} lg={6} xl={4} xxl={4}>
            <AnimationOnScroll animateIn="animate__fadeInUp" duration={2}>
              <Row justify="center">
                <Image
                  src="https://storage.googleapis.com/cdl_website_assets/home/logisticdrayageapp.png"
                  width="157px"
                  height="106px"
                  alt="logisticdrayageapp"
                />
              </Row>
            </AnimationOnScroll>
          </Col>
          <Col xs={22} sm={22} md={6} lg={6} xl={4} xxl={4}>
            <AnimationOnScroll animateIn="animate__fadeInUp" duration={2}>
              <Row justify="center">
                <Image
                  src="https://storage.googleapis.com/cdl_website_assets/home/logistictruckapp.png"
                  width="177px"
                  height="106px"
                  alt="logistictruckapp"
                />
              </Row>
            </AnimationOnScroll>
          </Col>
          <Col xs={22} sm={22} md={6} lg={6} xl={4} xxl={4}>
            <AnimationOnScroll animateIn="animate__fadeInUp" duration={2}>
              <Row justify="center">
                <Image
                  src="https://storage.googleapis.com/cdl_website_assets/home/logisticbatchapp.png"
                  width="106px"
                  height="106px"
                  objectFit="contain"
                  alt="logisticbatchapp"
                />
              </Row>
            </AnimationOnScroll>
          </Col>
          <Col xs={22} sm={22} md={6} lg={6} xl={4} xxl={4}>
            <AnimationOnScroll animateIn="animate__fadeInUp" duration={2}>
              <Row justify="center">
                <Image
                  src="https://storage.googleapis.com/cdl_website_assets/home/logisticrubyapp.png"
                  width="108px"
                  height="106px"
                  alt="logisticrubyapp"
                />
              </Row>
            </AnimationOnScroll>
          </Col>
        </Row>
        <Row justify="space-around" align="middle">
          <Col
            xs={{ span: 28 }}
            sm={{ span: 28 }}
            md={{ span: 24 }}
            lg={{ span: 24 }}
            xl={{ span: 24 }}
            flex={1}
          >
            <Row
              justify="center"
              style={{ marginTop: "2rem", marginBottom: "5rem" }}
            >
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <SignUp
                  size="large"
                  type="primary"
                  onClick={() => (user ? null : router.push("/sign-up"))}
                >
                  SIGN UP FOR FREE
                </SignUp>
              </AnimationOnScroll>
            </Row>
          </Col>
        </Row>
      </ContainerWeb>
      <ContainerMobile>
        <Swiper slidesPerView={1} loop>
          {data.map((item, i) => (
            <SwiperSlide key={i}>
              <Row justify="space-between" align="middle">
                <SwiperButtonPrev>
                  <LeftOutlined
                    style={{
                      fontSize: 40,
                      color: "white",

                      padding: "6px",
                    }}
                  />
                </SwiperButtonPrev>
                <AnimationOnScroll animateIn="animate__fadeInUp">
                  <Image
                    src={item.image}
                    objectFit="contain"
                    width={item.width}
                    height={item.height}
                    alt="mobileLogistic"
                  />
                </AnimationOnScroll>
                <SwiperButtonNext>
                  <RightOutlined
                    style={{
                      fontSize: 40,
                      color: "white",

                      padding: "6px",
                    }}
                  />
                </SwiperButtonNext>
              </Row>
            </SwiperSlide>
          ))}
        </Swiper>

        <Row
          justify="center"
          style={{ marginTop: "2rem", marginBottom: "5rem" }}
        >
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <SignUp
              size="large"
              type="primary"
              onClick={() => (user ? null : router.push("/sign-up"))}
            >
              SIGN UP FOR FREE
            </SignUp>
          </AnimationOnScroll>
        </Row>
      </ContainerMobile>
    </Container>
  );
};

export default Logistics;
