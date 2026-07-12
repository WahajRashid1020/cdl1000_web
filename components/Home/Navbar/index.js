import { Col, Row, Button, Menu, Popover, Collapse } from "antd";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { GiHamburgerMenu } from "react-icons/gi";
import { AiFillCloseCircle } from "react-icons/ai";
import RightDrawer from "../../RightDrawer";
import { useRouter } from "next/router";
import Image from "next/image";
const Nav = styled.div`
  ${(props) =>
    props.small ? `    position: sticky;` : `  position: absolute;`}
  top: 0px;
  padding: 10px;
  width: 100%;
  padding-top: 1rem;
  padding-left: 1rem;
  padding-inline: 1vw;
  z-index: 2;
  ${(props) =>
    props.small
      ? `  background-color: white;`
      : `background-color: transparent;`}
`;
const RightNav = styled.nav`
  @media (max-width: 770px) {
    display: none;
  }
`;
const MenuBurger = styled.div`
  cursor: pointer;
  @media (min-width: 770px) {
    display: none;
  }
`;

const LogoImg = styled.img`
  object-fit: "contain";
  width: 146px;
  height: 66px;
  cursor: pointer;
  ${(props) => (props.small ? `  filter: invert();` : `filter: none;`)}
`;

const Li = styled.div`
  @media (max-width: 770px) {
    font-size: 36px;
    margin-block: 30px;
  }

  text-decoration: none;
  cursor: pointer;
  padding: 0px 0;
  ${(props) => (props.small ? `  color: black;` : `color: white;`)}
  font-weight: 400;
`;

const LiMobile = styled.p`
  position: relative;
  display: inline-block;
  font-size: 15px;
  margin-block: 30px;
  color: black;
  font-weight: 600;
  margin-left: 15px;
  margin-top: 6px;
  font-family: "Montserrat", sans-serif;
`;

const GetInstantQuote = styled(Button)`
  @media (min-width: 1920px) {
    padding-inline: 11px;
  }

  background-color: #e4e835;
  border-color: #e4e835;
  color: black;
  font-size: 8pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 600;
  padding-inline: 10px;
  height: 2rem;
`;

const BatchLoadboardComingSoon = styled(Button)`
  font-size: 8pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 600;

  padding-inline: 20px;
  height: 2rem;
`;

const BatchLoadboardComingSoonMobile = styled(Button)`
  font-size: 8pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 600;
  margin-bottom: 1.5vh;
  padding-inline: 20px;
`;

const CollapseStyled = styled(Collapse)`
  background-color: white;
  border: none;
  &.ant-collapse > .ant-collapse-item {
    border-bottom: none;
  }
  &.ant-collapse-header {
    padding: 0px !important;
  }
`;

const Navbar = ({ black = false }) => {
  const router = useRouter();
  const [small, setSmall] = useState(black);
  const [stick, setStick] = useState(false);
  const [user, setUser] = useState(null);
  const [visibleDrawer, setVisibleDrawer] = useState(false);
  useEffect(() => {
    const fetchUserSesssion = async () => {
      const result = await localStorage.getItem("@user");
      setUser(JSON.parse(result));
    };
    fetchUserSesssion();
  }, []);

  const { Panel } = Collapse;
  const popOverContent = (
    <div
      style={{
        fontWeight: "700",
        fontFamily: '"Montserrat", sans-serif',
        padding: 0,
        borderColor: "transparent",
        color: "black",
        display: "inline-block",
        verticalAlign: "middle",
      }}
    >
      <Menu
        style={{
          fontWeight: "700",
          fontFamily: '"Montserrat", sans-serif',
        }}
      >
        <Menu.Item
          onClick={() => router.push("/drayage")}
          icon={
            <img
              src={
                "https://storage.googleapis.com/cdl_website_assets/home/drayage.png"
              }
              alt="drayage"
            />
          }
        >
          Drayage
        </Menu.Item>
        <Menu.Item
          onClick={() => router.push("/truckload")}
          icon={
            <img
              width={28}
              src={
                "https://storage.googleapis.com/cdl_website_assets/Shipper/serviceTruckload.png"
              }
              alt="serviceTruckload"
            />
          }
        >
          Truckload
        </Menu.Item>
        <Menu.Item
          onClick={() => router.push("/technology")}
          icon={
            <img
              src={
                "https://storage.googleapis.com/cdl_website_assets/home/technology.png"
              }
              alt="technology"
            />
          }
        >
          Technology
        </Menu.Item>
        <Menu.Item
          onClick={() => router.push("/daas")}
          icon={
            <img
              width={28}
              src={
                "https://storage.googleapis.com/cdl_website_assets/home/blackdaas.png"
              }
              alt="daas"
            />
          }
        >
          Daas
        </Menu.Item>
      </Menu>
    </div>
  );

  const popOverSupport = (
    <div
      style={{
        fontWeight: "700",
        fontFamily: '"Montserrat", sans-serif',
        padding: 0,
        borderColor: "transparent",
        color: "black",
        display: "inline-block",
        verticalAlign: "middle",
      }}
    >
      <Menu
        style={{
          fontWeight: "700",
          fontFamily: '"Montserrat", sans-serif',
        }}
      >
        <Menu.Item onClick={() => router.push("/contacts")}>
          Contact us
        </Menu.Item>
        <Menu.Item onClick={() => router.push("/agency")}>Agency</Menu.Item>
      </Menu>
    </div>
  );

  return (
    <Nav small={stick}>
      <Row justify="space-between" align="middle">
        <Col
          xs={10}
          sm={10}
          md={6}
          lg={{ span: 6, offset: 2 }}
          xl={{ span: 10, offset: 2 }}
          xxl={{ span: 10, offset: 2 }}
        >
          {visibleDrawer == true ? null : (
            <LogoImg
              small={small}
              src="https://storage.googleapis.com/cdl_website_assets/home/logo.svg"
              onClick={() => router.push("/")}
              alt="logo"
            />
          )}
        </Col>
        <Col xs={8} sm={6} md={17} lg={13} xl={11} xxl={{ span: 7, offset: 4 }}>
          <MenuBurger onClick={() => setVisibleDrawer(true)}>
            <Row justify="center" align="middle">
              <GiHamburgerMenu size={34} color={small ? "black" : "white"} />
              <Image
                objectFit="contain"
                width={80}
                height={50}
                style={{ marginLeft: 10 }}
                src="/static/inc5000_white_logo.webp"
                alt="batchLaptop"
              />
            </Row>
          </MenuBurger>
          <Row justify="center" align="middle">
            <RightNav>
              <Row justify="start" align="middle">
                <GetInstantQuote size="large" type="primary">
                  <Li
                    small={true}
                    hash="#calculator"
                    onClick={() => router.push("/quote")}
                  >
                    GET AN INSTANT QUOTE
                  </Li>
                </GetInstantQuote>
                <BatchLoadboardComingSoon
                  style={{
                    color: small ? "#000" : "#fff",
                    borderColor: small ? "#000" : "#fff",
                    marginLeft: "20px",
                  }}
                  size="large"
                  type="primary"
                >
                  BATCH LOADBOARD (COMING SOON)
                </BatchLoadboardComingSoon>
              </Row>
              <Row
                justify="space-between"
                align="middle"
                style={{ width: 430, marginTop: "1rem" }}
              >
                <Col>
                  <Popover
                    placement="bottom"
                    content={popOverContent}
                    trigger="hover"
                  >
                    <Li
                      small={small}
                      hash="#home"
                      onClick={() => router.push("/shippers")}
                    >
                      Shippers
                    </Li>
                  </Popover>
                </Col>
                <Col>
                  <Li
                    small={small}
                    hash="#carriers"
                    onClick={() => router.push("/carriers")}
                  >
                    Carriers
                  </Li>
                </Col>
                <Col>
                  <Li
                    small={small}
                    hash="#blog"
                    onClick={() => router.push("/blog")}
                  >
                    Blog
                  </Li>
                </Col>
                <Col>
                  <Popover
                    placement="bottom"
                    content={popOverSupport}
                    trigger="hover"
                  >
                    <Li small={small} hash="#home">
                      Support
                    </Li>
                  </Popover>
                </Col>
                <Col>
                  <Li
                    small={small}
                    hash="#blog"
                    onClick={() => router.push("/career")}
                  >
                    Join us
                  </Li>
                </Col>
                <Col>
                  {user ? (
                    <Li
                      small={small}
                      style={{ textDecoration: "underline", cursor: "default" }}
                      hash="#signup"
                    >
                      Hi {user?.first_name}!
                    </Li>
                  ) : (
                    <Li
                      small={small}
                      style={{ textDecoration: "underline" }}
                      hash="#signup"
                      onClick={() => router.push("/sign-up")}
                    >
                      Sign Up
                    </Li>
                  )}
                </Col>
                <Col>
                  <span
                    style={{
                      color: small ? "black" : "white",
                    }}
                  >
                    |
                  </span>
                </Col>
                <Col>
                  {user ? (
                    <Li
                      small={small}
                      hash="#login"
                      style={{ textDecoration: "underline" }}
                      onClick={async () => {
                        await localStorage.removeItem("@nuance");
                        await localStorage.removeItem("@user");
                        await localStorage.removeItem("@token");
                        router.reload();
                      }}
                    >
                      Logout
                    </Li>
                  ) : (
                    <Li
                      small={small}
                      hash="#login"
                      style={{ textDecoration: "underline" }}
                      onClick={() => router.push("/login")}
                    >
                      Login
                    </Li>
                  )}
                </Col>
              </Row>
            </RightNav>
            <RightNav>
              <Image
                objectFit="contain"
                width={80}
                height={50}
                style={{ marginLeft: 10 }}
                src="/static/inc5000_white_logo.webp"
                alt="batchLaptop"
              />
            </RightNav>
          </Row>
        </Col>
      </Row>
      <RightDrawer
        visibleDrawer={visibleDrawer}
        setVisibleDrawer={setVisibleDrawer}
      >
        <Row justify="start">
          <AiFillCloseCircle
            style={{ cursor: "pointer" }}
            size={24}
            color="black"
            onClick={() => setVisibleDrawer(false)}
          />
        </Row>
        <Row justify="flex-start">
          <Col span={24}>
            <CollapseStyled expandIconPosition="end" accordion>
              <Panel
                style={{
                  fontSize: "15px",
                  fontWeight: "600",
                  fontFamily: '"Montserrat", sans-serif',
                }}
                header="Shippers"
                key="1"
              >
                <Menu>
                  <Menu.Item
                    onClick={() => {
                      setVisibleDrawer(false);
                      router.push("/shippers");
                    }}
                    key={4}
                  >
                    Overview
                  </Menu.Item>
                  <Menu.Item
                    onClick={() => {
                      setVisibleDrawer(false);
                      router.push("/drayage");
                    }}
                    key={1}
                    icon={
                      <img
                        src={
                          "https://storage.googleapis.com/cdl_website_assets/home/drayage.png"
                        }
                        alt="drayage"
                      />
                    }
                  >
                    Drayage
                  </Menu.Item>
                  <Menu.Item
                    key={2}
                    icon={
                      <img
                        width={28}
                        src={
                          "https://storage.googleapis.com/cdl_website_assets/Shipper/serviceTruckload.png"
                        }
                        alt="serviceTruckload"
                      />
                    }
                    onClick={() => {
                      setVisibleDrawer(false);
                      router.push("/truckload");
                    }}
                  >
                    Truckload
                  </Menu.Item>
                  <Menu.Item
                    key={3}
                    icon={
                      <img
                        src={
                          "https://storage.googleapis.com/cdl_website_assets/home/technology.png"
                        }
                        alt="technology"
                      />
                    }
                    onClick={() => {
                      setVisibleDrawer(false);
                      router.push("/technology");
                    }}
                  >
                    Technology
                  </Menu.Item>
                  <Menu.Item
                    key={3}
                    icon={
                      <img
                        src={
                          "https://storage.googleapis.com/cdl_website_assets/home/technology.png"
                        }
                        alt="technology"
                      />
                    }
                    onClick={() => {
                      setVisibleDrawer(false);
                      router.push("/daas");
                    }}
                  >
                    Daas
                  </Menu.Item>
                </Menu>
              </Panel>
            </CollapseStyled>

            <br />
            <LiMobile
              hash="#carriers"
              onClick={() => {
                setVisibleDrawer(false);
                router.push("/carriers");
              }}
            >
              Carriers
            </LiMobile>
            <br />
            <LiMobile
              hash="#blog"
              onClick={() => {
                setVisibleDrawer(false);
                router.push("/blog");
              }}
            >
              Blog
            </LiMobile>
            <br />
            <CollapseStyled expandIconPosition="end" accordion>
              <Panel
                style={{
                  fontSize: "15px",
                  fontWeight: "600",
                  fontFamily: '"Montserrat", sans-serif',
                }}
                header="Support"
                key="1"
              >
                <Menu>
                  <Menu.Item
                    key={2}
                    onClick={() => {
                      setVisibleDrawer(false);
                      router.push("/contacts");
                    }}
                  >
                    Contact us
                  </Menu.Item>
                  <Menu.Item
                    key={3}
                    onClick={() => {
                      setVisibleDrawer(false);
                      router.push("/agency");
                    }}
                  >
                    Agency
                  </Menu.Item>
                </Menu>
              </Panel>
            </CollapseStyled>
            <br />
            <LiMobile
              hash="#blog"
              onClick={() => {
                setVisibleDrawer(false);
                router.push("/career");
              }}
            >
              Join us
            </LiMobile>
            <br />
            {!user ? (
              <LiMobile
                hash="#signup"
                onClick={() => {
                  setVisibleDrawer(false);
                  router.push("/sign-up");
                }}
              >
                Sign Up
              </LiMobile>
            ) : (
              <LiMobile
                small={small}
                style={{ textDecoration: "underline", cursor: "default" }}
                hash="#signup"
              >
                Hi {user?.first_name}!
              </LiMobile>
            )}
            <br />
            {!user ? (
              <LiMobile
                hash="#login"
                onClick={() => {
                  setVisibleDrawer(false);
                  router.push("/login");
                }}
              >
                {visibleDrawer == false ? "| Login" : "Login"}
              </LiMobile>
            ) : (
              <LiMobile
                hash="#login"
                onClick={async () => {
                  await localStorage.removeItem("@nuance");
                  await localStorage.removeItem("@user");
                  await localStorage.removeItem("@token");
                  router.reload();
                }}
              >
                {visibleDrawer == false ? "| Login" : "Logout"}
              </LiMobile>
            )}

            <br />
            <LiMobile>
              <GetInstantQuote
                size="large"
                type="primary"
                onClick={() => {
                  setVisibleDrawer(false);
                  router.push("/quote");
                }}
              >
                GET AN INSTANT QUOTE
              </GetInstantQuote>
            </LiMobile>
            <br />
            <LiMobile>
              <BatchLoadboardComingSoonMobile
                style={{
                  color: visibleDrawer == false ? "white" : "black",
                  borderColor: visibleDrawer == false ? "white" : "black",
                }}
                size="large"
                type="primary"
                ghost
              >
                BATCH LOADBOARD (COMING SOON)
              </BatchLoadboardComingSoonMobile>
            </LiMobile>
          </Col>
        </Row>
      </RightDrawer>
    </Nav>
  );
};

export default Navbar;
