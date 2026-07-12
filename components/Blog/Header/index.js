import React from "react";
import { Col, Row, Button, Card } from "antd";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";
import Image from "next/image";
const Container = styled.div`
  background-image: url("https://storage.googleapis.com/cdl_website_assets/Shipper/drayage/drayageHeader.png");
  background-repeat: repeat;
  background-size: cover;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  @media screen and (min-width: 768px) {
    height: 100vh;
  }
  @media screen and (max-width: 767px) {
    flex-wrap: wrap;
  }
  @media screen and (max-width: 500px) {
    background-image: url("https://storage.googleapis.com/cdl_website_assets/home/blogsHeaderMB.png");
  }
`;

const LeftContainer = styled.div`
  @media screen and (max-width: 767px) {
    display: none;
  }

  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 5rem;
  margin-left: 2rem;
`;
const RightContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding-block: 5rem;
  margin-top: 5rem;
`;

const Description = styled.p`
  @media screen and (max-width: 767px) {
    font-size: 12pt;
  }
  font-family: "Montserrat", sans-serif;
  font-size: 16pt;
  font-weight: 400;
  color: black;
  text-align: center;
  margin-top: -2rem;
`;

const SmallTitle = styled.h3`
  @media screen and (max-width: 1137px) {
    font-size: 12pt;
  }

  font-family: "Montserrat", sans-serif;
  font-size: 14pt;
  font-weight: 700;
  color: black;
  text-align: center;
  margin-bottom: -1rem;
`;

const Title = styled.h1`
  @media screen and (max-width: 1137px) {
    font-size: 25pt;
    padding: 1rem;
  }
  font-family: "Montserrat", sans-serif;
  font-size: 35pt;
  font-weight: 700;
  color: black;
  text-align: center;
`;

const CardTitle = styled.h1`
  @media screen and (max-width: 414px) {
    font-size: 11pt;
  }
  @media screen and (min-width: 767px) {
    font-size: 25pt;
  }

  font-family: "Montserrat", sans-serif;
  font-size: 25pt;
  font-weight: 700;
  color: black;
  text-align: start;
  margin-left: 30px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
`;

const CardDescription = styled.p`
  @media screen and (max-width: 767px) {
    font-size: 14pt;
  }
  @media screen and (min-width: 1440px) {
    font-size: 14pt;
  }

  font-family: "Montserrat", sans-serif;
  font-size: 12pt;
  font-weight: 400;
  color: black;
  text-align: start;
  padding-top: 1rem;
`;

const CardDate = styled.h3`
  @media screen and (max-width: 767px) {
    font-size: 12pt;
  }
  @media screen and (min-width: 1440px) {
    font-size: 14pt;
  }
  @media screen and (max-width: 414px) {
    margin-bottom: 0rem;
  }
  font-family: "Montserrat", sans-serif;
  font-size: 12pt;
  font-weight: 700;
  color: black;
  text-align: start;
  margin-left: 30px;
  margin-top: 2rem;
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
  margin-left: 2rem;
`;

const Header = ({ blogData }) => {
  const router = useRouter();
  return (
    <Container>
      <LeftContainer>
        <Row justify="center" align="middle">
          <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
            <Col
              xs={{ order: 1, span: 24 }}
              sm={{ order: 1, span: 24 }}
              md={{ order: 1, span: 24 }}
              lg={{ order: 2, span: 24 }}
              xl={{ offset: 2, span: 22 }}
              xxl={{ order: 2, span: 24 }}
            >
              <Row justify="start">
                <Card
                  style={{
                    backgroundColor: "#fff",
                    border: "0px",
                  }}
                  bodyStyle={{ padding: "2rem" }}
                >
                  <Row>
                    <Image
                      objectFit="contain"
                      width="288px"
                      height="192px"
                      src={
                        blogData
                          ? blogData[0]?.cover_photo
                          : "https://storage.googleapis.com/cdl_website_assets/home/blog1.webp"
                      }
                      alt="headerb"
                    />
                    <Col
                      margin
                      xs={22}
                      sm={22}
                      md={12}
                      lg={14}
                      xl={12}
                      xxl={10}
                    >
                      <CardDate>
                        {blogData ? blogData[0]?.created_at : "15.4.2022"}
                      </CardDate>
                      <CardTitle>
                        {blogData
                          ? blogData[0]?.title
                          : "How Much Data is the right amount?"}
                      </CardTitle>
                    </Col>
                  </Row>
                  <CardDescription>
                    {blogData
                      ? blogData[0]?.excerpt
                      : "Neither of those common thoughts are necessarily true. They are general rules of thumb, but it is exceedingly easy to find a plethora of counterexamples"}
                  </CardDescription>
                </Card>
                <ReadMore
                  size="large"
                  type="primary"
                  onClick={() =>
                    router.push(
                      `/blog/${
                        blogData
                          ? blogData[0]?.slug
                          : "how_much_data_is_the_right_amount"
                      }`
                    )
                  }
                >
                  READ MORE
                </ReadMore>
              </Row>
            </Col>
          </AnimationOnScroll>
        </Row>
      </LeftContainer>
      <RightContainer>
        <Row justify="center" align="middle">
          <Col
            xs={{ order: 0, span: 20 }}
            sm={{ order: 0, span: 12 }}
            md={{ order: 0, span: 18 }}
            lg={{ order: 0, span: 14 }}
            xl={{ order: 0, span: 18 }}
            xxl={{ order: 0, span: 16 }}
          >
            <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
              <SmallTitle> BLOG </SmallTitle>
              <Title> Our latest blogs </Title>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
              <Description>
                Discover what’s happening here at CDL 1000 and our thoughts on
                the issue, challenges and opportunities within the industry
                today.
              </Description>
            </AnimationOnScroll>
          </Col>
        </Row>
      </RightContainer>
    </Container>
  );
};

export default Header;
