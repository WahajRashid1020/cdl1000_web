import { Col, Row, Card } from "antd";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import styled from "styled-components";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { SwiperButtonNext } from "../../../common/SwiperButtonNext";
import { SwiperButtonPrev } from "../../../common/SwiperButtonPrev";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";
import apiRequest from "../../../common/apiRequest";
const Container = styled.div`
  background-color: white;
`;
const ContainerWeb = styled.div`
  margin: 0px;
  padding: 0px;
  @media screen and (max-width: 825px) {
    display: none;
  }
`;
const Main = styled.div`
  background-image: url("https://storage.googleapis.com/cdl_website_assets/home/Newsbg.jpeg");
  background-repeat: no-repeat;
  background-size: cover;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-block: 4rem;
  @media screen and (max-width: 825px) {
    display: none;
  }
`;
const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-block: 4rem;
`;
const Title = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: 25pt;
  font-weight: 700;
  color: black;
  text-align: center;
  padding-top: 0.5rem;
`;
const Subtitle = styled.p`
  font-size: 20pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  color: black;
  text-align: left;
  margin: 0px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  line-clamp: 1;
  -webkit-box-orient: vertical;
`;
const Description = styled.p`
  font-size: 18pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 200;
  color: black;
  text-align: left;
  height: 50%;
  letter-spacing: 0px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 2;
  -webkit-box-orient: vertical;
`;
const ReadMore = styled.div`
  font-size: 16pt;
  flex: 30%;
  font-weight: 700;
  cursor: pointer;
`;
const ImgNews = styled.img`
  object-fit: contain;
`;
const ContainerMobile = styled.div`
  background-color: #efdfcf;
  padding: 2rem;
  padding-bottom: 4rem;
  @media screen and (min-width: 825px) {
    display: none;
  }
`;

const ButtonContMob = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #e1e934;
  border-color: #e1e934;
  color: black;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 4rem;
  height: 3rem;
  cursor: pointer;
`;

const News = () => {
  const router = useRouter();
  const [blogData, setBlogData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const result = await apiRequest(
        process.env.NEXT_PUBLIC_BLOGS,
        {
          method: "get",
          url: "recent_blog",
        }
      );
      if (result?.status === 200) {
        setBlogData(result.data.data);
        setLoading(false);
      } else {
        return false;
      }
      setLoading(false);
    };
    fetch();
  }, []);
  return (
    <Container>
      <ContainerWeb>
        <Main>
          <MainContainer>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Title>CDL in the news</Title>
            </AnimationOnScroll>
            <Row justify="center" align="top">
              {blogData?.map((item, index) => (
                <Col xs={22} sm={22} md={10} lg={8} xl={7} xxl={7} key={index}>
                  <Row justify="center">
                    <AnimationOnScroll
                      animateIn="animate__fadeInUp"
                      duration={2}
                    >
                      <Card
                        style={{
                          margin: "1rem",
                          backgroundColor: "#eedfce",
                          border: "0px",
                          boxShadow: "none",
                        }}
                        bodyStyle={{ padding: "0" }}
                        cover={
                          <img
                            style={{ objectFit: "cover" }}
                            alt="example"
                            height={"200px"}
                            src={item?.cover_photo}
                          />
                        }
                      >
                        <Subtitle>{item?.title}</Subtitle>
                        <Description>{item?.excerpt}</Description>

                        <Row justify="left" align="middle">
                          <Col xs={22} sm={22} md={12} lg={14} xl={10} xxl={8}>
                            <ReadMore
                              onClick={() => router.push(`/blog/${item?.slug}`)}
                            >
                              Read More
                            </ReadMore>
                          </Col>
                          <Col xs={22} sm={22} md={8} lg={6} xl={6} xxl={6}>
                            <ImgNews src="https://storage.googleapis.com/cdl_website_assets/home/newsarrow.png" />
                          </Col>
                        </Row>
                      </Card>
                    </AnimationOnScroll>
                  </Row>
                </Col>
              ))}
            </Row>
          </MainContainer>
        </Main>
      </ContainerWeb>

      <ContainerMobile>
        <Title>CDL in the news</Title>
        <Swiper slidesPerView={1} loop>
          {blogData?.map((item, i) => (
            <SwiperSlide key={i}>
              <Row justify="center">
                <AnimationOnScroll animateIn="animate__fadeInUp" duration={2}>
                  <Card
                    key={i}
                    style={{
                      border: "0px",
                      width: "100%",
                      margin: "0rem",
                      boxShadow: "none",
                    }}
                    bordered={false}
                    bodyStyle={{ padding: "0", backgroundColor: "#efdfcf" }}
                    cover={
                      <img
                        alt="example"
                        src={item?.cover_photo}
                        style={{ objectFit: "cover", height: "40vh" }}
                      />
                    }
                  >
                    <Subtitle>{item.title}</Subtitle>
                    <Description>{item.excerpt}</Description>

                    <Row justify="center">
                      {" "}
                      <ButtonContMob
                        style={{ width: 300 }}
                        onClick={() => router.push(`/blog/${item?.slug}`)}
                      >
                        Read More
                      </ButtonContMob>
                    </Row>
                  </Card>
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

export default News;
