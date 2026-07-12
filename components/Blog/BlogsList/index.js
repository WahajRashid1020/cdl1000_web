import React from "react";
import { Col, Row, Button, Card } from "antd";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
import dynamic from "next/dynamic";
// lottie-web touches `document` on import, which breaks SSR/prerender.
// Load it client-side only.
const Lottie = dynamic(() => import("react-lottie-player"), { ssr: false });
import Loader from "../../../common/loader.json";
import { useRouter } from "next/router";
import Image from "next/image";
const Container = styled.div`
  background-color: #f2f2f2;
  width: 100%;
  padding-right: 15px;
  padding-left: 15px;
  padding-top: 30px;
  margin-right: auto;
  margin-left: auto;

  @media (min-width: 576px) {
    max-width: 540px;
  }
  @media (min-width: 768px) {
    max-width: 720px;
  }
  @media (min-width: 992px) {
    max-width: 960px;
  }
  @media (min-width: 1200px) {
    max-width: 1140px;
  }
  @media only screen and (min-width: 1200px) {
    max-width: 1200px;
  }
`;

const CardTitle = styled.h1`
  @media screen and (min-width: 767px) {
    font-size: 16pt;
  }

  @media screen and (max-width: 1440px) {
    font-size: 16pt;
  }
  @media screen and (min-width: 1920px) {
    font-size: 22pt;
  }

  @media screen and (max-width: 414px) {
    font-size: 14pt;
  }
  font-family: "Montserrat", sans-serif;
  font-size: 20pt;
  font-weight: 700;
  color: black;
  text-align: start;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1; /* number of lines to show */
  line-clamp: 1;
  -webkit-box-orient: vertical;
`;

const CardDescription = styled.p`
  @media screen and (max-width: 767px) {
    font-size: 11pt;
  }
  @media screen and (min-width: 1440px) {
    font-size: 12pt;
  }

  @media screen and (min-width: 1920px) {
    font-size: 16pt;
  }

  font-family: "Montserrat", sans-serif;
  font-size: 11pt;
  font-weight: 400;
  color: black;
  text-align: start;
  letter-spacing: 0px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3; /* number of lines to show */
  line-clamp: 3;
  -webkit-box-orient: vertical;
`;

const CardDate = styled.h3`
  @media screen and (max-width: 767px) {
    font-size: 12pt;
  }

  @media screen and (max-width: 414px) {
    margin-bottom: 0rem;
  }
  font-family: "Montserrat", sans-serif;
  font-size: 12pt;
  font-weight: 700;
  color: black;
  text-align: start;
  margin-top: 1rem;
`;

const ReadMore = styled(Button)`
  background-color: #fa4515;
  border-color: #fa4515;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 1rem;
  height: 3rem;
  margin-top: -25px;
  margin-bottom: 2rem;
  margin-left: 2rem;
`;

const BlogList = ({ blogData, loading }) => {
  const router = useRouter();

  return (
    <Container>
      <Row justify="center" align="top" gutter={[20, 20]}>
        {loading ? (
          <Row justify="center" align="middle">
            <Col>
              <Lottie loop animationData={Loader} play />
            </Col>
          </Row>
        ) : blogData !== null && blogData?.length !== 0 ? (
          blogData?.map((item, index) => (
            <Col
              key={index}
              xs={{ span: 22 }}
              sm={{ span: 22 }}
              md={{ span: 12 }}
              lg={{ span: 8 }}
              xl={{ span: 8 }}
              xxl={{ span: 8 }}
            >
              <AnimationOnScroll
                animateIn="animate__fadeInUp"
                duration={1}
                animateOnce
                initiallyVisible
              >
                <Row justify="start">
                  <Card
                    style={{
                      padding: "2rem",
                      backgroundColor: "#fff",
                      border: "0px",
                    }}
                    bodyStyle={{ padding: "0" }}
                    cover={
                      <Image
                        alt="example"
                        style={{ objectFit: "cover" }}
                        height={"200px"}
                        width={"314px"}
                        objectFit="cover"
                        src={
                          item?.cover_photo
                            ? item?.cover_photo
                            : "/ph/home_blog1_webp.svg"
                        }
                      />
                    }
                  >
                    <Col
                      margin
                      xs={22}
                      sm={22}
                      md={12}
                      lg={24}
                      xl={22}
                      xxl={24}
                    >
                      <CardDate>{item?.created_at}</CardDate>
                      <CardTitle>{item?.title}</CardTitle>
                    </Col>
                    <CardDescription>{item?.excerpt}</CardDescription>
                  </Card>
                  <ReadMore onClick={() => router.push(`/blog/${item.slug}`)}>
                    Read More
                  </ReadMore>
                </Row>
              </AnimationOnScroll>
            </Col>
          ))
        ) : (
          <Image
            src="/ph/home_nodata_cuate_svg.svg"
            alt="empty"
            objectFit="contain"
            width={500}
            height={500}
          />
        )}
      </Row>
    </Container>
  );
};

export default BlogList;
