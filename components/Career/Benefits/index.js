import { Card, Col, Row } from "antd";
import Image from "next/image";
import React from "react";
import { AnimationOnScroll } from "react-animation-on-scroll";
import styled from "styled-components";
const Container = styled.div`
  background-color: #f2f2f2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-block: 5rem;
  width: 100%;
  @media screen and (min-width: 1500px) {
    height: 100vh;
  }
`;

const Title = styled.p`
  font-size: 11pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  text-align: center;
  margin-top: 1rem;
  margin-bottom: 0px;
  color: black;
`;
const Text = styled.p`
  font-size: 24pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  text-align: center;
  color: black;
`;
const Benefits = () => {
  return (
    <Container>
      <AnimationOnScroll animateIn="animate__fadeInUp">
        <Text>What we are offering you</Text>
      </AnimationOnScroll>
      <Row
        justify="center"
        align="top"
        gutter={[0, 10]}
        style={{ border: "0px solid red" }}
      >
        <Col xs={20} sm={20} md={10} lg={8} xl={5} xxl={5}>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Card style={{ height: 180 }}>
              <Row justify="center">
                <Image
                  height={64}
                  width={64}
                  objectFit="contain"
                  src="https://storage.googleapis.com/cdl_website_assets/career/pto.png"
                  alt="pto"
                />
              </Row>
              <Title>PTO</Title>
            </Card>
          </AnimationOnScroll>
        </Col>

        <Col xs={20} sm={20} md={10} lg={8} xl={5} xxl={5}>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Card style={{ height: 180 }}>
              <Row justify="center">
                <Image
                  height={64}
                  width={64}
                  objectFit="contain"
                  src="https://storage.googleapis.com/cdl_website_assets/career/401k.png"
                  alt="401k"
                />
              </Row>
              <Title>401K</Title>
            </Card>
          </AnimationOnScroll>
        </Col>
        <Col xs={20} sm={20} md={10} lg={8} xl={5} xxl={5}>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Card style={{ height: 180 }}>
              <Row justify="center">
                <Image
                  height={64}
                  width={64}
                  objectFit="contain"
                  src="https://storage.googleapis.com/cdl_website_assets/career/life%20insurance.png"
                  alt="life insurance"
                />
              </Row>
              <Title>Life Insurance</Title>
            </Card>
          </AnimationOnScroll>
        </Col>

        <Col xs={20} sm={20} md={10} lg={8} xl={5} xxl={5}>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Card style={{ height: 180 }}>
              <Row justify="center">
                <Image
                  height={64}
                  width={64}
                  objectFit="contain"
                  src="https://storage.googleapis.com/cdl_website_assets/career/paid%20holidays.png"
                  alt="paid holidays"
                />
              </Row>
              <Title>Paid Holidays</Title>
            </Card>
          </AnimationOnScroll>
        </Col>
        <Col xs={20} sm={20} md={10} lg={8} xl={5} xxl={5}>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Card style={{ height: 180 }}>
              <Row justify="center">
                <Image
                  height={64}
                  width={64}
                  objectFit="contain"
                  src="https://storage.googleapis.com/cdl_website_assets/career/medical%20benefits.png"
                  alt="medical benefit"
                />
              </Row>
              <Title>Medical Benefits</Title>
            </Card>
          </AnimationOnScroll>
        </Col>
        <Col xs={20} sm={20} md={10} lg={8} xl={5} xxl={5}>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Card style={{ height: 180 }}>
              <Row justify="center">
                <Image
                  height={64}
                  width={64}
                  objectFit="contain"
                  src="https://storage.googleapis.com/cdl_website_assets/career/dental.png"
                  alt="dental"
                />
              </Row>
              <Title>Dental Insurance</Title>
            </Card>
          </AnimationOnScroll>
        </Col>
        <Col xs={20} sm={20} md={10} lg={8} xl={5} xxl={5}>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Card style={{ height: 180 }}>
              <Row justify="center">
                <Image
                  height={64}
                  width={64}
                  objectFit="contain"
                  src="https://storage.googleapis.com/cdl_website_assets/career/vision%20insurance.png"
                  alt="vission insurance"
                />
              </Row>
              <Title>Vision Insurance</Title>
            </Card>
          </AnimationOnScroll>
        </Col>
        <Col xs={20} sm={20} md={10} lg={8} xl={5} xxl={5}>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Card style={{ height: 180 }}>
              <Row justify="center">
                <Image
                  height={64}
                  width={64}
                  objectFit="contain"
                  src="https://storage.googleapis.com/cdl_website_assets/career/compensation.png"
                  alt="compensation"
                />
              </Row>
              <Title>Competitive Compensation Package</Title>
            </Card>
          </AnimationOnScroll>
        </Col>
        <Col xs={20} sm={20} md={10} lg={8} xl={5} xxl={5}>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Card style={{ height: 180 }}>
              <Row justify="center">
                <Image
                  height={64}
                  width={64}
                  objectFit="contain"
                  src="https://storage.googleapis.com/cdl_website_assets/career/supplemental%20offering.png"
                  alt="supplemental"
                />
              </Row>
              <Title>Supplemental Offering through Aflac</Title>
            </Card>
          </AnimationOnScroll>
        </Col>
        <Col xs={20} sm={20} md={10} lg={8} xl={5} xxl={5}>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Card style={{ height: 180 }}>
              <Row justify="center">
                <Image
                  height={64}
                  width={64}
                  objectFit="contain"
                  src="https://storage.googleapis.com/cdl_website_assets/career/snacks.png"
                  alt="snacks"
                />
              </Row>
              <Title>Snacks and drinks, all the snacks.</Title>
            </Card>
          </AnimationOnScroll>
        </Col>
      </Row>
    </Container>
  );
};

export default Benefits;