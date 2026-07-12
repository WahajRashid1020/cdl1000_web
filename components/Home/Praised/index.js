import React from "react";
import { Col, Row, Button } from "antd";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";

const Container = styled.div`
  background-image: url("https://storage.googleapis.com/cdl_website_assets/home/praisedBG.png");
  background-repeat: no-repeat;
  background-size: cover;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding-block: 5rem;
`;
const Title = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 25pt;
  font-weight: 700;
  color: black;
  text-align: center;
`;

const Description = styled.p`
  font-size: 25pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 200;
  text-align: center;
  margin-block: 2rem;
  font-style: italic;
`;

const SmallText = styled.p`
  font-size: 15pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  text-align: center;
`;

const ReadMore = styled(Button)`
  background-color: #242424;
  border-color: #242424;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 3rem;
  height: 3rem;
`;
export const Praised = () => {
  const router = useRouter();

  return (
    <Container>
      <Row justify="center" align="middle">
        <Col
          xs={22}
          sm={22}
          md={18}
          lg={16}
          xl={12}
          style={{ backgroundColor: "#f2f2f2" }}
        >
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Title>Praised by shippers and carriers</Title>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Description>
              &quot;For as long as I’m in this position, we will continue to use
              CDL as our primary carrier from NY, to TX for drayage. You make
              our job easier.&quot;
            </Description>
            <SmallText>-ExxonMobil</SmallText>
          </AnimationOnScroll>
          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
              <ReadMore
                size="large"
                type="primary"
                onClick={() => router.push("/shippers")}
              >
                Read More
              </ReadMore>
            </AnimationOnScroll>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};
export default Praised;
