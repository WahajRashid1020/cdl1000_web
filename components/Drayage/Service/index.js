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
    margin-bottom: 2rem;
    margin-right: 0px;
    margin-top: 0rem;
    margin: 1rem;
  }
  background-color: #e4e734;
  border-color: #e4e734;
  color: black;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 500;
  margin-right: 30px;
  margin-top: 2rem;
  padding-inline: 1rem;
`;
const SignUp = styled(Button)`
  @media screen and (max-width: 414px) {
    margin-top: 0rem;
  }
  background-color: #fa4415;
  border-color: none;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 500;
  padding-inline: 1rem;
  margin-top: 2rem;
`;
const ImgMap = styled.img`
  object-fit: contain;
  margin-top: -4rem;
  margin-left: 8rem;
  height: 50vh;
  width: 50vw;
  @media screen and (min-width: 1920px) {
    margin-top: -5rem;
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
              <Description> Turn around demurrage clean up</Description>

              <Divider style={{ backgroundColor: "black" }} />
              <Description>Empty clean up (DC/YARD Shuttles)</Description>
              <Divider style={{ backgroundColor: "black" }} />
              <Description>
                High volume (50+ containers a day) turnaround
              </Description>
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
                  <SmallTitle>Terminal locations</SmallTitle>
                  <ImgMap
                    src="https://storage.googleapis.com/cdl_website_assets/Shipper/drayage/drayageMap.webp"
                    alt="drayageMap"
                  />
                </Row>
                <GetAQuote
                  size="large"
                  type="primary"
                  onClick={() => router.push("/quote")}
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
              <Description>
                Emergency container management services, from port or rail pick
                up, with storage, to final delivery{" "}
              </Description>
              <Divider style={{ backgroundColor: "black" }} />
              <Description>Private chassis equipment; 20, 40, 45ft</Description>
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
              <Description>
                Loaded lifts available in Chicago, Houston, and Los Angeles
              </Description>
              <Divider style={{ backgroundColor: "black" }} />
              <Description>
                Yard storage available for export, import or to prevent
                overcrowding{" "}
              </Description>
            </Row>
          </Col>

          <TerminalLocationsMobile>
            <Col justify="start">
              <DrayageDotLogo
                src="https://storage.googleapis.com/cdl_website_assets/Shipper/drayage/drayageDotLogo.png"
                alt="drayagedotlogo"
              />
              <SmallTitle>Terminal locations</SmallTitle>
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
            <Row justify="center" align="middle">
              {" "}
              <GetAQuote size="large" type="primary">
                GET A QUOTE
              </GetAQuote>
              <SignUp
                size="large"
                type="primary"
                onClick={() => (user ? null : router.push("/sign-up"))}
              >
                SIGN UP FOR FREE
              </SignUp>
            </Row>
          </TerminalLocationsMobile>
        </Row>
      </Col>
    </Container>
  );
};

export default Service;
