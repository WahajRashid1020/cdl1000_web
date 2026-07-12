import React from "react";
import { Col, Row } from "antd";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
import Image from "next/image";

const Container = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  @media screen and (min-width: 1052px) {
    height: 100vh;
  }
  @media screen and (max-width: 767px) {
    flex-wrap: wrap;
  }
`;

const LeftContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: bottom;
  background-color: #bea6da;
  padding-block: 3rem;
`;
const RightContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: bottom;
  background-color: #e4e835;
  padding-block: 3rem;
`;

const SmallDescription = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 12pt;
  font-weight: 400;
  color: black;
  text-align: start;
`;

const Title = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: 25pt;
  font-weight: 700;
  color: black;
  text-align: start;
`;

const Bullet = styled.p`
  font-size: 12pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 300;
  text-align: start;
  margin-bottom: 0px;
  margin-left: 10px;
`;

const CdlEthicsContainer = styled.div`
  background-color: #fff;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding-block: 5rem;
`;

const Detail = () => {
  return (
    <Col>
      <CdlEthicsContainer>
        <Row justify="center" align="middle">
          <Col xs={20} sm={20} md={20} lg={22} xl={22} xxl={24}>
            <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
              <Title>CDL 1000 Ethics</Title>
            </AnimationOnScroll>
            <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
              {[
                "Equality",
                "Respect",
                "Transparency",
                "Integrity",
                "Accountability",
                "Providing excellence",
                "Upholding reputation ",
                "Trustworthiness",
                "Loyalty",
                "Lawfulness",
                "Compassion",
                "Responsibility",
              ].map((item, index) => (
                <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                  <SmallDescription>
                    {index + 1}.{item}
                  </SmallDescription>
                </AnimationOnScroll>
              ))}
            </AnimationOnScroll>
          </Col>
        </Row>
      </CdlEthicsContainer>
      <Container>
        <LeftContainer>
          <Row justify="center" align="middle">
            <Col xs={20} sm={20} md={17} lg={22} xl={22} xxl={22}>
              <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
                <Title>Equality</Title>
                <Bullet>
                  Companies should strive to act fairly and commit to exercising
                  in.
                </Bullet>
                {[
                  "Our leaders use reliable and honorable methods to gain an advantage over the competition.",
                  "We have open minds and treat everyone fairly. ",
                  "We hire fair and equal to all individuals.",
                  "We practice fair marketing initiatives for business partnerships and compete fair within the market for new customers.",
                ].map((item, index) => (
                  <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                    <Row
                      style={{ paddingLeft: 20 }}
                      justify="start"
                      align="top"
                    >
                      <Image
                        width={20}
                        height={20}
                        objectFit="contain"
                        src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                        alt="ar"
                      />
                      <Bullet style={{ width: "80%" }}>{item}</Bullet>
                    </Row>
                  </AnimationOnScroll>
                ))}
              </AnimationOnScroll>
            </Col>
          </Row>
        </LeftContainer>
        <RightContainer>
          <Row justify="center" align="middle">
            <Col xs={20} sm={20} md={18} lg={22} xl={22} xxl={22}>
              <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
                <Title> Respect</Title>
                <Bullet>
                  Having basic respect for peoples rights, privacy, and dignity
                  including individuals within and outside the company is
                  crucial.
                </Bullet>
                {[
                  "We respect all races, sex, nationalities, and religions entirely.",
                  "We respect our customers’ and employees’ privacy with bank account details, health background, or social security numbers private.",
                  "We operate with and respect our industry-specific laws.",
                ].map((item, index) => (
                  <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                    <Row
                      style={{ paddingLeft: 20 }}
                      justify="start"
                      align="middle"
                    >
                      <Image
                        width={20}
                        height={20}
                        objectFit="contain"
                        src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                        alt="ar"
                      />
                      <Bullet style={{ width: "80%" }}>{item}</Bullet>
                    </Row>
                  </AnimationOnScroll>
                ))}
              </AnimationOnScroll>
            </Col>
          </Row>
        </RightContainer>
      </Container>
      <Container>
        <LeftContainer style={{ backgroundColor: "#e4e835" }}>
          <Row justify="center" align="middle">
            <Col xs={20} sm={20} md={17} lg={22} xl={22} xxl={22}>
              <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
                <Title> Transparency</Title>
                <Bullet>
                  Transparency is the foundation of solid relationship-building
                  with customers that directly impacts the success and stability
                  of our company.
                </Bullet>
                {[
                  "Accurately representing facts.",
                  "Telling the truth in its entirety.",
                  "Communicating clearly and openly about everything a company does and says.",
                ].map((item, index) => (
                  <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                    <Row justify="top">
                      <Image
                        width={20}
                        height={20}
                        objectFit="contain"
                        src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                        alt="ar"
                      />
                      <Bullet style={{ width: "80%" }}>{item}</Bullet>
                    </Row>
                  </AnimationOnScroll>
                ))}
              </AnimationOnScroll>
            </Col>
          </Row>
        </LeftContainer>
        <RightContainer style={{ backgroundColor: "#fa4510" }}>
          <Row justify="center" align="middle">
            <Col xs={20} sm={20} md={18} lg={22} xl={22} xxl={22}>
              <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
                <Title style={{ color: "#fff" }}> Integrity</Title>
                <Bullet style={{ color: "#fff" }}>
                  Even when we feel pressured to do otherwise, sticking with our
                  decisions and words shows honor and courage. Our moral means
                  everything to us.
                </Bullet>
                {[
                  "We honor our promotions and discounts.                  ",
                  "If we say it, we mean it.",
                  "We honor our prices",
                  "We believe the customer is right.",
                ].map((item, index) => (
                  <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                    <Row>
                      <Image
                        width={20}
                        height={20}
                        objectFit="contain"
                        src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                        alt="ar"
                      />
                      <Bullet style={{ color: "#fff", width: "80%" }}>
                        {item}
                      </Bullet>
                    </Row>
                  </AnimationOnScroll>
                ))}
              </AnimationOnScroll>
            </Col>
          </Row>
        </RightContainer>
      </Container>
      <Container>
        <LeftContainer style={{ backgroundColor: "#bea6da" }}>
          <Row justify="center" align="middle">
            <Col xs={20} sm={20} md={17} lg={22} xl={22} xxl={22}>
              <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
                <Title> Accountability</Title>
                <Bullet>
                  As an ethical business, we accept responsibility for all our
                  decisions as a company. As we pursue our creativity and
                  innovation to the
                </Bullet>
                {[
                  "We admit our mistakes.",
                  "We take the consequences.",
                  "We learn as we are constantly growing.",
                  "We share the result transparently.",
                ].map((item, index) => (
                  <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                    <Row>
                      <Image
                        width={20}
                        height={20}
                        objectFit="contain"
                        src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                        alt="ar"
                      />
                      <Bullet style={{ width: "80%" }}>{item}</Bullet>
                    </Row>
                  </AnimationOnScroll>
                ))}
              </AnimationOnScroll>
            </Col>
          </Row>
        </LeftContainer>
        <RightContainer style={{ backgroundColor: "#e4e835" }}>
          <Row justify="center" align="middle">
            <Col xs={20} sm={20} md={18} lg={22} xl={22} xxl={22}>
              <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
                <Title> Provide excellence</Title>
                <Bullet>
                  As an ethical organization, we strive to provide excellence.
                  We seek to constantly improve our performance and technology
                  to help ease the lives of our customers.
                </Bullet>
                {[
                  "We deliver quality technology",
                  "We provide superior customer success ",
                  "We offer premium services. ",
                  "We offer the best price.",
                ].map((item, index) => (
                  <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                    <Row>
                      <Image
                        width={20}
                        height={20}
                        objectFit="contain"
                        src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                        alt="ar"
                      />
                      <Bullet style={{ width: "80%" }}>{item}</Bullet>
                    </Row>
                  </AnimationOnScroll>
                ))}
              </AnimationOnScroll>
            </Col>
          </Row>
        </RightContainer>
      </Container>
      <Container>
        <LeftContainer style={{ backgroundColor: "#e4e835" }}>
          <Row justify="center" align="middle">
            <Col xs={20} sm={20} md={17} lg={22} xl={22} xxl={22}>
              <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
                <Title> Reputation upholding</Title>
                <Bullet>
                  We seek to maintain and protect a positive reputation as an
                  ethical company. Upholding our good reputation means being
                  engaged in conduct that uplifts our company.
                </Bullet>
                {[
                  "We offer a motivating work culture.",
                  "We keep our investors engaged.",
                  "We provide exceptional customer success.",
                ].map((item, index) => (
                  <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                    <Row>
                      <Image
                        width={20}
                        height={20}
                        objectFit="contain"
                        src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                        alt="ar"
                      />
                      <Bullet style={{ width: "80%" }}>{item}</Bullet>
                    </Row>
                  </AnimationOnScroll>
                ))}
              </AnimationOnScroll>
            </Col>
          </Row>
        </LeftContainer>
        <RightContainer style={{ backgroundColor: "#fa4510" }}>
          <Row justify="center" align="middle">
            <Col xs={20} sm={20} md={18} lg={22} xl={22} xxl={22}>
              <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
                <Title style={{ color: "#fff" }}> Trustworthiness</Title>
                <Bullet style={{ color: "#fff" }}>
                  Companies that keep promises and fulfill commitments to our
                  employees, brand partnerships, employees, and vendors display
                  our commitment to our business ethics. We are dependable.
                </Bullet>
                {[
                  "We fulfill our commitments to customers.",
                  "We fulfill our obligations to our partnerships.",
                  "We fulfill our obligations to our employees.",
                  "We fulfill our obligations to our vendors.",
                ].map((item, index) => (
                  <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                    <Row>
                      <Image
                        width={20}
                        height={20}
                        objectFit="contain"
                        src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                        alt="ar"
                      />
                      <Bullet style={{ color: "#fff", width: "80%" }}>
                        {item}
                      </Bullet>
                    </Row>
                  </AnimationOnScroll>
                ))}
              </AnimationOnScroll>
            </Col>
          </Row>
        </RightContainer>
      </Container>
      <Container>
        <LeftContainer style={{ backgroundColor: "#bea6da" }}>
          <Row justify="center" align="middle">
            <Col xs={20} sm={20} md={18} lg={22} xl={22} xxl={22}>
              <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
                <Title> Loyalty</Title>
                <Bullet>
                  Loyalty encompasses all of our relationships, including
                  employees, partners, investors, vendors, and customers.
                  Loyalty allows our business to make the best decisions
                  benefiting our relationships, not capitalizing crucial.
                </Bullet>
                {[
                  "We put you first over personal gain.",
                  "We advance with you, not ahead of you.",
                  "We do not operate in conflict of interest.",
                ].map((item, index) => (
                  <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                    <Row>
                      <Image
                        width={20}
                        height={20}
                        objectFit="contain"
                        src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                        alt="ar"
                      />
                      <Bullet style={{ width: "80%" }}>{item}</Bullet>
                    </Row>
                  </AnimationOnScroll>
                ))}
              </AnimationOnScroll>
            </Col>
          </Row>
        </LeftContainer>
        <RightContainer style={{ backgroundColor: "#e4e835" }}>
          <Row justify="center" align="middle">
            <Col xs={20} sm={20} md={17} lg={22} xl={22} xxl={22}>
              <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
                <Title> Lawfulness</Title>
                <Bullet>
                  We are a company that works within the boundaries of the legal
                  system set for us. We are more credible and honorable,
                  establishing a strong positive reputation as a company.
                </Bullet>
                {[
                  "We abide by legal obligations and regulations.",
                  "We pay our taxes and support our community. ",
                  "We provide a safe working environment.",
                ].map((item, index) => (
                  <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                    <Row>
                      <Image
                        width={20}
                        height={20}
                        objectFit="contain"
                        src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                        alt="ar"
                      />
                      <Bullet style={{ width: "80%" }}>{item}</Bullet>
                    </Row>
                  </AnimationOnScroll>
                ))}
              </AnimationOnScroll>
            </Col>
          </Row>
        </RightContainer>
      </Container>
      <Container>
        <LeftContainer style={{ backgroundColor: "#e4e835" }}>
          <Row justify="center" align="middle">
            <Col xs={20} sm={20} md={18} lg={22} xl={22} xxl={22}>
              <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
                <Title> Compassion</Title>
                <Bullet>
                  As best business practices need to be made with careful
                  consideration of the options and how each one may affect a
                  person or community helps reduce the potential negative
                  impacts to our industry.
                </Bullet>
                {[
                  "We demonstrate kindness.",
                  "We are understanding.",
                  "We care about the livelihood of others.",
                  "We genuinely care about people.",
                ].map((item, index) => (
                  <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                    <Row>
                      <Image
                        width={20}
                        height={20}
                        objectFit="contain"
                        src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                        alt="ar"
                      />
                      <Bullet style={{ width: "80%" }}>{item}</Bullet>
                    </Row>
                  </AnimationOnScroll>
                ))}
              </AnimationOnScroll>
            </Col>
          </Row>
        </LeftContainer>
        <RightContainer style={{ backgroundColor: "#fa4510" }}>
          <Row justify="center" align="middle">
            <Col xs={20} sm={20} md={17} lg={22} xl={22} xxl={22}>
              <AnimationOnScroll animateIn="animate__fadeInUp" duration={1}>
                <Title style={{ color: "#fff" }}> Responsibility</Title>
                <Bullet style={{ color: "#fff" }}>
                  Our company has high ethical standards by recognized parties
                  and is responsible to our employees and customers, and
                  understands how their leadership’s conduct affects the
                  business.
                </Bullet>
                {[
                  "We understand the conduct of leadership.",
                  "All we have is our word, and we are responsible for it.",
                  "We are accountable for upholding our standards.",
                  "We are accountable for making logical decisions.",
                ].map((item, index) => (
                  <AnimationOnScroll key={index} animateIn="animate__fadeInUp">
                    <Row>
                      <Image
                        width={20}
                        height={20}
                        objectFit="contain"
                        src="https://storage.googleapis.com/cdl_website_assets/career/arrow.png"
                        alt="ar"
                      />
                      <Bullet style={{ color: "#fff", width: "80%" }}>
                        {item}
                      </Bullet>
                    </Row>
                  </AnimationOnScroll>
                ))}
              </AnimationOnScroll>
            </Col>
          </Row>
        </RightContainer>
      </Container>
    </Col>
  );
};

export default Detail;
