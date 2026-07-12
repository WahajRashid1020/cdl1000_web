import React, { useState, useEffect } from "react";
import { Col, Row, Button, Divider } from "antd";
import styled from "styled-components";
import { useRouter } from "next/router";

const Container = styled.div`
  background-color: #f2f2f2;
  padding-block: 5rem;
  display: flex;
  @media screen and (min-width: 1440px) {
    height: 100%;
  }
  @media screen and (max-width: 767px) {
    height: 100%;
  }
`;

const Title = styled.h1`
  @media screen and (min-width: 767px) {
    font-size: 15pt;
  }
  @media screen and (max-width: 1440px) {
    font-size: 25pt;
  }
  @media screen and (min-width: 1920px) {
    font-size: 32pt;
  }

  font-family: "Montserrat", sans-serif;
  font-size: 32pt;
  font-weight: 700;
  color: black;
  text-align: start;
  margin-top: 0.5rem;
`;

const SmallTitle = styled.h3`
  @media screen and (min-width: 767px) {
    font-size: 15pt;
  }
  @media screen and (max-width: 1440px) {
    font-size: 25pt;
  }
  @media screen and (min-width: 1920px) {
    font-size: 28pt;
  }
  font-family: "Montserrat", sans-serif;
  font-size: 20pt;
  font-weight: 700;
  color: black;
  text-align: start;
`;

const Description = styled.p`
  @media screen and (max-width: 450px) {
    font-size: 11pt;
  }

  font-family: "Montserrat", sans-serif;
  font-size: 14pt;
  font-weight: 400;
  color: black;
  text-align: start;
`;

const GetAQuote = styled(Button)`
  @media screen and (max-width: 414px) {
  }
  background-color: #e4e734;
  border-color: #e4e734;
  color: black;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 500;
`;

const SignUp = styled(Button)`
  background-color: #fa4415;
  border-color: none;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 500;
`;

const ImgMap = styled.img`
  object-fit: contain;
  margin-left: 8rem;
  height: 50vh;
  width: 50vw;
  @media screen and (min-width: 1920px) {
    margin-top: 1rem;
    margin-left: 20rem;
    height: auto;
    width: auto;
  }
  @media screen and (max-width: 991px) {
    display: none;
    margin-left: 5rem;
  }
`;

const TerminalLocations = styled.div`
  @media screen and (max-width: 991px) {
    display: none;
  }
`;

const TerminalLocationsMobile = styled.div`
  display: none;
  @media screen and (max-width: 991px) {
    display: contents;
  }
`;

const DrayageDotLogo = styled.img`
  @media screen and (min-width: 414px) {
    object-fit: contain;
    height: 60vh;
    width: 60vw;
  }
  @media screen and (max-width: 995px) {
    object-fit: contain;
    height: 60vh;
    width: 60vw;
    margin: 2rem;
  }
`;

const Service = () => {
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
      <Col>
        <Row justify="center" align="top">
          <Col
            xs={{ offset: 0, span: 20 }}
            sm={{ offset: 0, span: 18 }}
            md={{ offset: 0, span: 16 }}
            lg={{ offset: 0, span: 6 }}
            xl={{ offset: 0, span: 6 }}
            xxl={{ offset: 0, span: 6 }}
          >
            <Title>What the service includes</Title>
          </Col>
          <Col
            xs={{ offset: 0, span: 20 }}
            sm={{ offset: 0, span: 18 }}
            md={{ offset: 0, span: 16 }}
            lg={{ offset: 1, span: 4 }}
            xl={{ offset: 1, span: 4 }}
            xxl={{ offset: 1, span: 4 }}
          >
            <Row>
              <Divider style={{ backgroundColor: "black" }} />
              <Description>
                53’ dry and reefer available to pair containers for final
                delivery
              </Description>

              <Divider style={{ backgroundColor: "black" }} />
              <Description>Utilizing medium and large fleets</Description>
              <Divider style={{ backgroundColor: "black" }} />
              <Description>Providing creative solutions</Description>
            </Row>
            <Row
              xs={{ order: 1, span: 24 }}
              sm={{ order: 1, span: 24 }}
              md={{ order: 1, span: 10 }}
              lg={{ order: 1, span: 10 }}
              xl={{ order: 1, span: 11 }}
              xxl={{ order: 1, span: 9 }}
              flex={1}
            >
              <TerminalLocations>
                <Row justify="start">
                  <SmallTitle>Located near every major port/ramp</SmallTitle>
                  <ImgMap src="https://storage.googleapis.com/cdl_website_assets/Shipper/drayage/drayageMap.webp" alt="mapdr" />
                </Row>
                <GetAQuote
                  size="large"
                  type="primary"
                  onClick={() => router.push("/quote")}
                  style={{ marginRight: 10 }}
                >
                  GET A QUOTE
                </GetAQuote>
                <SignUp
                  size="large"
                  type="primary"
                  onClick={() => (user ? null : router.push("/sign-up"))}
                >
                  SIGN UP FOR FREE
                </SignUp>
              </TerminalLocations>
            </Row>
          </Col>
          <Col
            xs={{ offset: 0, span: 20 }}
            sm={{ offset: 0, span: 18 }}
            md={{ offset: 0, span: 16 }}
            lg={{ offset: 1, span: 4 }}
            xl={{ offset: 1, span: 4 }}
            xxl={{ offset: 1, span: 4 }}
          >
            <Row>
              <Divider style={{ backgroundColor: "black" }} />
              <Description>Full shipment visibility</Description>
              <Divider style={{ backgroundColor: "black" }} />
              <Description> Tracking and tracing</Description>
              <Divider style={{ backgroundColor: "black" }} />
              <Description> Coast to Coast</Description>
            </Row>
          </Col>
          <Col
            xs={{ offset: 0, span: 20 }}
            sm={{ offset: 0, span: 18 }}
            md={{ offset: 0, span: 16 }}
            lg={{ offset: 1, span: 4 }}
            xl={{ offset: 1, span: 4 }}
            xxl={{ offset: 1, span: 4 }}
          >
            <Row>
              <Divider style={{ backgroundColor: "black" }} />
              <Description>Dump trucks</Description>
              <Divider style={{ backgroundColor: "black" }} />
              <Description>Tri axles / Roll off equipment</Description>
              <Divider style={{ backgroundColor: "black" }} />
              <Description>Port to port</Description>
            </Row>
          </Col>

          <TerminalLocationsMobile>
            <Col justify="start" style={{ padding: "1rem" }}>
              <DrayageDotLogo src="https://storage.googleapis.com/cdl_website_assets/Shipper/drayage/drayageDotLogo.png" />
              <SmallTitle>Located near every major port/ramp</SmallTitle>
              <Description>Atlanta</Description>
              <Description>Chicago</Description>
              <Description>Savannah</Description>
              <Description>Indianapolis</Description>
              <Description>Jacksonville</Description>
              <Description> Los Angeles</Description>
              <Description>Lyons, IL</Description>
              <br />
              <Description>Kansas City (coming soon) </Description>
              <Description>New York (coming soon)</Description>
              <Description>New Jersey (coming soon)</Description>
              <br />
              <br />
            </Col>
            <Row justify="center" align="middle" gutter={[10, 0]}>
              <Col sm={20}>
                <GetAQuote
                  size="large"
                  type="primary"
                  style={{ marginTop: 10 }}
                  onClick={() => router.push("/quote")}
                >
                  GET A QUOTE
                </GetAQuote>
              </Col>
              <Col sm={20}>
                <SignUp
                  size="large"
                  type="primary"
                  style={{ marginTop: 10 }}
                  onClick={() => (user ? null : router.push("/sign-up"))}
                >
                  SIGN UP FOR FREE
                </SignUp>
              </Col>
            </Row>
          </TerminalLocationsMobile>
        </Row>
      </Col>
    </Container>
  );
};

export default Service;
