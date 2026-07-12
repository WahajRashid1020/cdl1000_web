import { Col, Row } from "antd";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import styled from "styled-components";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { SwiperButtonNext } from "../../../common/SwiperButtonNext";
import { SwiperButtonPrev } from "../../../common/SwiperButtonPrev";
import { AnimationOnScroll } from "react-animation-on-scroll";
import Image from "next/image";
const Container = styled.div`
  background-color: white;
  padding-block: 5rem;
`;
const Title = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: 25pt;
  font-weight: 700;
  color: black;
  text-align: center;
`;
const ContainerWeb = styled.div`
  @media screen and (max-width: 767px) {
    display: none;
  }
`;
const ContainerMobile = styled.div`
  @media screen and (min-width: 766px) {
    display: none;
  }
`;

const data = [
  {
    image:
      "https://storage.googleapis.com/cdl_website_assets/home/usaToday.png",
  },
  {
    image: "https://storage.googleapis.com/cdl_website_assets/home/foxNews.png",
  },
  {
    image: "https://storage.googleapis.com/cdl_website_assets/home/nbc.png",
  },
  {
    image: "https://storage.googleapis.com/cdl_website_assets/home/forbes.png",
  },
  {
    image: "https://storage.googleapis.com/cdl_website_assets/home/cbs.png",
  },
];

const Featured = () => {
  return (
    <Container>
      <AnimationOnScroll animateIn="animate__fadeInUp">
        <Title>Featured in</Title>
      </AnimationOnScroll>
      <ContainerWeb>
        <Row justify="center" align="middle">
          <Col xs={22} sm={22} md={8} lg={5} xl={4} xxl={4}>
            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <Image
                  src="https://storage.googleapis.com/cdl_website_assets/home/usaToday.png"
                  height={150}
                  width={150}
                  objectFit="contain"
                  alt="usaToday"
                />
              </AnimationOnScroll>
            </Row>
          </Col>
          <Col xs={22} sm={22} md={8} lg={2} xl={2} xxl={4}>
            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <Image
                  src="https://storage.googleapis.com/cdl_website_assets/home/foxNews.png"
                  height={100}
                  width={100}
                  objectFit="contain"
                  alt="foxNews"
                />
              </AnimationOnScroll>
            </Row>
          </Col>
          <Col xs={22} sm={22} md={8} lg={4} xl={4} xxl={4}>
            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <Image
                  src="https://storage.googleapis.com/cdl_website_assets/home/nbc.png"
                  height={150}
                  width={150}
                  objectFit="contain"
                  alt="nbc"
                />
              </AnimationOnScroll>
            </Row>
          </Col>
          <Col xs={22} sm={22} md={8} lg={3} xl={3} xxl={4}>
            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <Image
                  src="https://storage.googleapis.com/cdl_website_assets/home/forbes.png"
                  height={150}
                  width={150}
                  objectFit="contain"
                  alt="forbes"
                />
              </AnimationOnScroll>
            </Row>
          </Col>
          <Col xs={22} sm={22} md={8} lg={4} xl={3} xxl={4}>
            <Row justify="center">
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <Image
                  src="https://storage.googleapis.com/cdl_website_assets/home/cbs.png"
                  height={150}
                  width={150}
                  objectFit="contain"
                  alt="cbs"
                />
              </AnimationOnScroll>
            </Row>
          </Col>
        </Row>
      </ContainerWeb>
      <ContainerMobile>
        <Swiper slidesPerView={1} loop>
          {data.map((item, i) => (
            <SwiperSlide key={i}>
              <Row justify="center">
                <AnimationOnScroll animateIn="animate__fadeInUp">
                  <Image
                    height={100}
                    width={100}
                    objectFit="contain"
                    alt="mbfeat"
                    src={item.image}
                  />
                </AnimationOnScroll>
              </Row>
            </SwiperSlide>
          ))}

          <Row justify="center" style={{ marginTop: "2rem" }}>
            <SwiperButtonPrev>
              <LeftOutlined
                style={{
                  fontSize: 40,
                  color: "black",

                  padding: "6px",
                }}
              />
            </SwiperButtonPrev>
            <SwiperButtonNext>
              <RightOutlined
                style={{
                  fontSize: 40,
                  color: "black",

                  padding: "6px",
                }}
              />
            </SwiperButtonNext>
          </Row>
        </Swiper>
      </ContainerMobile>
    </Container>
  );
};

export default Featured;
