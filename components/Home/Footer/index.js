import { Col, Row } from "antd";
import React from "react";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
import {
  FacebookFilled,
  InstagramFilled,
  LinkedinFilled,
} from "@ant-design/icons";
import { useRouter } from "next/router";
import Image from "next/image";
const FooterContWeb = styled.div`
  background-color: white;
  display: flex;
  flex-direction: column;

  padding: 2rem;
  padding-block: 4rem;
  @media screen and (max-width: 812px) {
    display: none;
  }
`;
const FooterContMobile = styled.div`
  background-color: white;
  display: flex;
  flex-direction: column;

  padding: 2rem;
  padding-block: 4rem;
  @media screen and (min-width: 812px) {
    display: none;
    border: 0px;
  }
`;

const ReviewOnGoogle = styled.p`
  font-size: 17.42pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  color: black;
  text-align: left;
  @media screen and (max-width: 814px) {
    text-align: left;
    margin-top: 2rem;
  }
`;

const GoogleCont = styled.div`
  display: flex;
  flex-direction: row;
  border-left: 1px solid #d8d4d4;
  justify-content: center;
  align-items: center;
  padding-bottom: 2rem;
  @media screen and (max-width: 814px) {
    border: 0px;
    justify-content: left;
    margin-top: 2rem;
    margin-right: 2rem;
  }
`;

const LeftCont = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: left;
  cursor: pointer;

  @media screen and (max-width: 814px) {
    flex-direction: column;
    justify-content: left;
  }
`;
const TabCont = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: right;
  font-size: 16pt;
  @media screen and (max-width: 814px) {
    flex-direction: column;

    justify-content: left;
    margin-top: 2rem;
  }
  @media screen and (max-width: 949px) {
    flex-direction: column;
    justify-content: right;
  }
`;
const Tab = styled.p`
  font-size: 12pt;
  font-weight: 400;
  font-family: "Montserrat", sans-serif;
  margin-right: 15px;
  cursor: pointer;
  @media screen and (max-width: 814px) {
    margin: 0px;
  }
  &:hover {
    color: #f34e01;
    cursor: pointer;
  }
`;
const TabSocial = styled.div`
  display: flex;
  flex-direction: row;
  margin-top: 1rem;
  justify-content: left;

  @media screen and (max-width: 812px) {
    flex-direction: column;
    justify-content: left;
    margin-top: 2rem;
  }
`;

const Web = () => {
  const router = useRouter();
  return (
    <FooterContWeb>
      <Row justify="space-around">
        <Col xs={22} sm={22} md={9} lg={6} xl={6} xxl={5}>
          <LeftCont>
            <Col>
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <a
                  href="https://www.google.com/search?q=cdl1000&oq=cdl1000&aqs=chrome..69i57j46i175i199i512j69i60l6.2234j0j7&sourceid=chrome&ie=UTF-8#lrd=0x880e3723ff6e8a53:0x16b665f50a79c7de,1,,,"
                  target="_blank"
                  rel="noreferrer"
                >
                  <ReviewOnGoogle>Review us on Google!</ReviewOnGoogle>

                  <Image
                    width={150}
                    height={100}
                    objectFit="contain"
                    src="https://storage.googleapis.com/cdl_website_assets/home/google.png"
                    alt="google"
                  />
                </a>
              </AnimationOnScroll>
            </Col>
          </LeftCont>
        </Col>
        <Col xs={24} sm={24} md={10} lg={8} xl={8} xxl={9}>
          <GoogleCont>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Image
                width={250}
                height={100}
                objectFit="contain"
                src="https://storage.googleapis.com/cdl_website_assets/home/cdlLogoLight.png"
                alt="cdllogo"
              />
              <TabSocial>
                <Row>
                  <a
                    href="https://www.linkedin.com/company/cdl-1000"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <LinkedinFilled
                      style={{
                        fontSize: "34px",
                        color: "white",
                        border: "0px solid red",
                        borderRadius: "50%",
                        backgroundColor: "#f34e01",
                        padding: "10px",
                        cursor: "pointer",
                      }}
                    />
                  </a>
                  {"\u00a0\u00a0"} {"\u00a0\u00a0"} {"\u00a0\u00a0"}
                  <a
                    href="https://www.instagram.com/cdl1000/?hl=en"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <InstagramFilled
                      style={{
                        fontSize: "34px",
                        color: "white",
                        border: "0px solid red",
                        borderRadius: "50%",
                        backgroundColor: "#f34e01",
                        padding: "10px",
                        cursor: "pointer",
                      }}
                    />
                  </a>
                  {"\u00a0\u00a0"} {"\u00a0\u00a0"} {"\u00a0\u00a0"}
                  <a
                    href="https://www.facebook.com/cdl1000/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FacebookFilled
                      style={{
                        fontSize: "34px",
                        color: "white",
                        border: "0px solid red",
                        borderRadius: "50%",
                        backgroundColor: "#f34e01",
                        padding: "10px",
                        cursor: "pointer",
                      }}
                    />
                  </a>
                  {"\u00a0\u00a0"} {"\u00a0\u00a0"} {"\u00a0\u00a0"}
                </Row>
              </TabSocial>
            </AnimationOnScroll>
          </GoogleCont>
        </Col>
        <Col xs={22} sm={22} md={10} lg={10} xl={10} xxl={9}>
          <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
            <TabCont>
              <Tab onClick={() => router.push("/terms-and-conditions")}>
                Terms of service{" "}
              </Tab>

              <Tab onClick={() => router.push("/privacy-policy")}>
                Privacy Policy{" "}
              </Tab>

              <Tab onClick={() => router.push("/code-of-ethics")}>
                Code Of Ethics{" "}
              </Tab>
            </TabCont>
          </AnimationOnScroll>
          {/* <Row justify="center">
            <Col lg={{ offset: 0 }} xl={{ offset: 7 }} xxl={{ offset: 10 }}>
              <Image
                width={100}
                height={100}
                alt="inc"
                objectFit="contain"
                src="https://storage.googleapis.com/cdl_website_assets/home/inc5000.webp"
              />
            </Col>
          </Row> */}
        </Col>
      </Row>
    </FooterContWeb>
  );
};
const App = () => {
  return (
    <FooterContMobile>
      <Row justify="space-around">
        <Col xs={24} sm={24} md={8} lg={8} xl={8} xxl={7}>
          <GoogleCont>
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <Image
                width={250}
                height={100}
                alt="logo"
                objectFit="contain"
                src="https://storage.googleapis.com/cdl_website_assets/home/cdlLogoLight.png"
              />
              <TabSocial>
                <Row>
                  <Col xs={24} sm={24} md={24} lg={10} xl={10} xxl={9}>
                    <a
                      href="https://www.linkedin.com/company/cdl-1000"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <LinkedinFilled
                        style={{
                          fontSize: "34px",
                          color: "white",
                          border: "0px solid red",
                          borderRadius: "50%",
                          backgroundColor: "#f34e01",
                          padding: "10px",
                          cursor: "pointer",
                        }}
                      />
                    </a>
                    {"\u00a0\u00a0"} {"\u00a0\u00a0"} {"\u00a0\u00a0"}
                    <a
                      href="https://www.instagram.com/cdl1000/?hl=en"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <InstagramFilled
                        style={{
                          fontSize: "34px",
                          color: "white",
                          border: "0px solid red",
                          borderRadius: "50%",
                          backgroundColor: "#f34e01",
                          padding: "10px",
                          cursor: "pointer",
                        }}
                      />
                    </a>
                    {"\u00a0\u00a0"} {"\u00a0\u00a0"} {"\u00a0\u00a0"}
                    <a
                      href="https://www.facebook.com/cdl1000/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FacebookFilled
                        style={{
                          fontSize: "34px",
                          color: "white",
                          border: "0px solid red",
                          borderRadius: "50%",
                          backgroundColor: "#f34e01",
                          padding: "10px",
                          cursor: "pointer",
                        }}
                      />
                    </a>
                    {"\u00a0\u00a0"} {"\u00a0\u00a0"} {"\u00a0\u00a0"}
                  </Col>
                  <Col
                    xs={8}
                    sm={8}
                    md={6}
                    lg={10}
                    xl={10}
                    xxl={9}
                    style={{ display: "flex", justifyContent: "right" }}
                  ></Col>
                </Row>
              </TabSocial>
            </AnimationOnScroll>
          </GoogleCont>
        </Col>
        <Col xs={22} sm={22} md={9} lg={6} xl={6} xxl={5}>
          <LeftCont>
            <Col>
              <AnimationOnScroll animateIn="animate__fadeInUp">
                <a
                  href="https://www.google.com/search?q=cdl1000&oq=cdl1000&aqs=chrome..69i57j46i175i199i512j69i60l6.2234j0j7&sourceid=chrome&ie=UTF-8#lrd=0x880e3723ff6e8a53:0x16b665f50a79c7de,1,,,"
                  target="_blank"
                  rel="noreferrer"
                >
                  <ReviewOnGoogle>Review us on Goolge!</ReviewOnGoogle>
                  <Image
                    width={150}
                    height={100}
                    objectFit="contain"
                    alt="google"
                    src="https://storage.googleapis.com/cdl_website_assets/home/google.png"
                  />
                </a>
              </AnimationOnScroll>
            </Col>
          </LeftCont>
        </Col>
        <Col xs={22} sm={22} md={7} lg={10} xl={10} xxl={9}>
          <AnimationOnScroll animateIn="animate__fadeInUp" initiallyVisible>
            <TabCont>
              <Tab onClick={() => router.push("/terms-and-conditions")}>
                Terms of service{" "}
              </Tab>

              <Tab onClick={() => router.push("/privacy-policy")}>
                Privacy Policy{" "}
              </Tab>

              <Tab>Code Of Ethics </Tab>
            </TabCont>
          </AnimationOnScroll>
          {/* <Row justify="flex-start">
            <Image
              width={100}
              height={100}
              alt="inc"
              objectFit="contain"
              src="https://storage.googleapis.com/cdl_website_assets/home/inc5000.webp"
              style={{ marginTop: "1rem" }}
            />
          </Row> */}
        </Col>
      </Row>
    </FooterContMobile>
  );
};
const Footer = () => {
  return (
    <>
      <App />
      <Web />
    </>
  );
};

export default Footer;
